---
title: Slow Laravel API? Find and fix N+1 queries first
metaTitle: Slow Laravel API? Find and Fix N+1 Queries
description: A step-by-step way to find N+1 queries in a Laravel API, fix them with eager loading, and check indexes before you reach for caching.
date: 2026-12-12
service: laravel-bug-fixing-performance
---
An endpoint that was fast with 20 test records can take seconds with 2,000 real ones. Before adding a cache or a bigger server, count the queries. If the number grows with the number of records, you have an N+1 problem.

## What it looks like

```php
$orders = Order::latest()->limit(50)->get();

return $orders->map(fn ($order) => [
    'id' => $order->id,
    'customer' => $order->customer->name,
]);
```

This runs one query for the orders, then one more for each order's customer: 51 queries for 50 rows. API resources hide the same problem well, because the relationship is loaded in a different file.

## Make Laravel tell you

Add this to the `boot` method of `AppServiceProvider`:

```php
use Illuminate\Database\Eloquent\Model;

Model::preventLazyLoading(! $this->app->isProduction());
```

Lazy loading a relationship on a list of records now throws an exception in development and in tests, so you find the problem before your users do. In production nothing changes.

## Fix it with eager loading

```php
$orders = Order::with('customer:id,name')
    ->latest()
    ->limit(50)
    ->get();
```

That is two queries, whatever the number of rows. Keep `id` in the column list, because Laravel needs it to match customers to orders.

If you only need a number, do not load the records at all:

```php
$customers = Customer::withCount('orders')->paginate(50);
```

In API resources, use `whenLoaded` so a resource never triggers a query by itself:

```php
'customer' => new CustomerResource($this->whenLoaded('customer')),
```

## Then check the remaining queries

When the query count is low and the endpoint is still slow, look at how each query runs:

```php
Order::where('status', 'pending')
    ->orderByDesc('created_at')
    ->limit(50)
    ->explain()
    ->dd();
```

In MySQL, `type: ALL` with a large `rows` value means the whole table is being scanned. For this query, one index that covers both the filter and the sort helps:

```php
$table->index(['status', 'created_at']);
```

Column order matters. Put the column you filter by equality first, then the one you sort by.

## Never return everything

`Model::all()` in an API is a delay waiting to happen. Use `paginate()` when the client needs a total, or `cursorPaginate()` for long lists and infinite scroll, where skipping thousands of rows gets expensive.

## Keep it fixed

A small test stops the problem from returning:

```php
public function test_order_list_uses_a_fixed_number_of_queries(): void
{
    Order::factory()->count(30)->create();

    DB::enableQueryLog();
    $this->getJson('/api/orders')->assertOk();

    $this->assertLessThanOrEqual(5, count(DB::getQueryLog()));
}
```

Set the limit a little above what the endpoint needs today, including any authentication queries.

Caching still has its place, but add it after this. A cache in front of an N+1 query only hides it until the cache expires.
