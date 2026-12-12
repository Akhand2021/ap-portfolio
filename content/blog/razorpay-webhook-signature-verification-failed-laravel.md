---
title: Razorpay webhook signature verification failed in Laravel: 6 causes
metaTitle: Fix Razorpay Webhook Signature Errors in Laravel
description: Why Razorpay webhook signature verification fails in Laravel, how to find which of six causes you have, and a working controller you can copy.
date: 2026-12-12
service: razorpay-integration
---
Razorpay signs every webhook with HMAC SHA-256. The key is your **webhook secret**, the message is the **raw request body**, and the result arrives in the `X-Razorpay-Signature` header. If your calculated value differs, one of those two inputs is wrong.

## A working controller

```php
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RazorpayWebhookController extends Controller
{
    public function __invoke(Request $request)
    {
        $expected = hash_hmac(
            'sha256',
            $request->getContent(),
            config('services.razorpay.webhook_secret')
        );

        $received = $request->header('X-Razorpay-Signature', '');

        if (! hash_equals($expected, $received)) {
            return response('Invalid signature', 400);
        }

        // The event is genuine. Store it and process it in a queued job.

        return response('OK');
    }
}
```

Add the secret to `config/services.php`:

```php
'razorpay' => [
    'webhook_secret' => env('RAZORPAY_WEBHOOK_SECRET'),
],
```

If this still fails, work through the causes below in order.

## 1. You are hashing parsed JSON

This is the mistake to rule out first. `json_encode($request->all())` looks like the same data, but spacing, escaped slashes and number formats can change. One different byte produces a completely different hash. Always use `$request->getContent()`.

## 2. You are using the API key secret

The webhook secret is the value you typed when you created the webhook in the Razorpay dashboard. It is not the key secret that comes with your API key.

## 3. You are mixing up the two signatures

Razorpay has a second signature, returned to the browser after checkout as `razorpay_signature`. That one signs `order_id|payment_id` with the **API key secret**. The code for one will never verify the other.

## 4. Test and live mode have different webhooks

Webhooks are set up separately in test and live mode. If verification works in test mode and fails after launch, check that the production server has the secret from the live webhook.

## 5. Laravel is reading an old or empty secret

After you run `php artisan config:cache`, calls to `env()` outside the config files return `null`. Read the secret through `config()`, as above, and rebuild the cache after changing `.env`:

```bash
php artisan config:cache
```

## 6. The secret was changed recently

Razorpay's documentation says that retries of older requests must be validated with the old secret. If you rotate the secret, accept both values for a short period.

## Is it really a signature problem?

A `419` response means Laravel's CSRF protection blocked the request before your controller ran. Put the route in `routes/api.php`, or exclude it in `bootstrap/app.php` on Laravel 11 and later:

```php
->withMiddleware(function (Middleware $middleware) {
    $middleware->validateCsrfTokens(except: [
        'webhooks/razorpay',
    ]);
})
```

## Before you go live

- Compare signatures with `hash_equals()`, not `==`.
- Never log the secret. Logging the length of the body is enough to spot a changed payload.
- Use the `x-razorpay-event-id` header to ignore duplicate deliveries. The header value is unique for each event.
- Do not skip verification "for now". Without it, anyone who finds the URL can mark an order as paid.

Razorpay's own reference is [Validate and Test Webhooks](https://razorpay.com/docs/webhooks/validate-test/).
