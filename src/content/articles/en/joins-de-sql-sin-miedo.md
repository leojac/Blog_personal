---
title: 'SQL joins without fear'
description: 'INNER, LEFT and when to use each one: a visual guide to combining tables without losing rows by accident.'
date: 2026-05-25
category: sql
tags: [sql, joins, databases]
---

A `JOIN` combines rows from two tables using a shared column. The eternal question is which one to use; almost everything is solved with two types.

## The example tables

```sql
-- customers(id, name)    orders(id, customer_id, total)
```

## INNER JOIN: only what matches

```sql
SELECT c.name, o.total
FROM customers AS c
INNER JOIN orders AS o ON o.customer_id = c.id;
```

It returns only customers **with** orders. If a customer never bought anything, they do not show up.

## LEFT JOIN: everything on the left

```sql
SELECT c.name, COALESCE(SUM(o.total), 0) AS total_spent
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.id
GROUP BY c.name;
```

It keeps every customer and leaves `NULL` where there are no orders. `COALESCE` turns that into 0.

## Rule of thumb

- Only care about rows with data in **both** tables? `INNER JOIN`.
- Need to also see rows with **no** match? `LEFT JOIN`.

When the numbers do not add up, first check whether the `JOIN` duplicated or dropped rows.
