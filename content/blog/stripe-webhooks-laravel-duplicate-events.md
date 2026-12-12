---
title: How to handle duplicate Stripe webhooks in Laravel
metaTitle: Handle Duplicate Stripe Webhooks in Laravel
description: Stripe can deliver the same webhook more than once. Use a unique index, a queued job and a conditional update so each order is processed only once.
date: 2026-12-12
service: stripe-integration
---
Stripe can send your endpoint the same event more than once, and it does not guarantee that events arrive in order. In live mode it keeps retrying failed deliveries for up to three days. If your code sends an email or ships an order each time, customers will notice.

The fix has three parts: verify the event, record its ID once, and make the final update safe to repeat.

## 1. Let the database reject duplicates

Checking "have I seen this ID?" in PHP is not enough, because two requests can check at the same moment. A unique index settles it.

```php
Schema::create('webhook_events', function (Blueprint $table) {
    $table->id();
    $table->string('provider');
    $table->string('event_id');
    $table->timestamp('received_at');
    $table->unique(['provider', 'event_id']);
});
```

## 2. Verify, record and queue

```php
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Stripe\Exception\SignatureVerificationException;
use Stripe\Webhook;

public function __invoke(Request $request)
{
    try {
        $event = Webhook::constructEvent(
            $request->getContent(),
            $request->header('Stripe-Signature', ''),
            config('services.stripe.webhook_secret')
        );
    } catch (\UnexpectedValueException|SignatureVerificationException $e) {
        return response('Invalid webhook', 400);
    }

    DB::transaction(function () use ($event) {
        $isNew = DB::table('webhook_events')->insertOrIgnore([
            'provider' => 'stripe',
            'event_id' => $event->id,
            'received_at' => now(),
        ]);

        if ($isNew) {
            ProcessStripeEvent::dispatch($event->type, $event->data->object->id);
        }
    });

    return response('OK');
}
```

Two details matter here:

- **Duplicates still get a 200 response.** Returning an error would make Stripe send the event again.
- **The insert and the dispatch share a transaction.** If queueing fails, the insert is rolled back, Stripe receives an error, and the retry is treated as new.

Slow work stays in the job because Stripe expects a quick response. If it waits too long, it treats the delivery as failed and retries.

## 3. Make the update safe to repeat

Event IDs do not catch everything. One payment can produce several different events, and a queued job can run twice if a worker stops halfway. So the job should change the order only if it is still waiting for payment:

```php
$updated = Order::where('stripe_session_id', $this->objectId)
    ->where('status', 'pending')
    ->update(['status' => 'paid', 'paid_at' => now()]);

if ($updated === 1) {
    SendReceipt::dispatch($this->objectId);
}
```

Only one run can move the order from `pending` to `paid`, so only one run queues the receipt.

This example assumes the job is handling `checkout.session.completed`. For payment methods that settle later, check that the session's `payment_status` is `paid` before you fulfil the order.

## Do not rely on event order

A `customer.subscription.updated` event may arrive before `customer.subscription.created`. When order matters, use the event as a signal and fetch the current object from the Stripe API. Stripe also advises against using the event timestamp to decide what came first.

## Test it

Use the Stripe CLI to forward events to your machine:

```bash
stripe listen --forward-to localhost:8000/webhooks/stripe
stripe trigger checkout.session.completed
```

Then resend that event using the ID that `stripe listen` printed:

```bash
stripe events resend evt_your_event_id
```

Your `webhook_events` table should still contain one row for it. Stripe's full guidance is in [Receive Stripe events in your webhook endpoint](https://docs.stripe.com/webhooks).
