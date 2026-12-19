# SQL for analytics

> Aggregate and join tables for a modeling dataset.

## In one line

Aggregate and join tables for a modeling dataset.

## Real-life analogy

A ledger is useful only when its rows and totals can be checked against the receipts.

## Why it exists

An orders table contains customer IDs, dates and totals. Inspect missing values, aggregate spend by customer and verify the totals against the input.

## How it works

### 1. Filter

Select rows within the intended time window.

### 2. Join

Join tables on stable keys and check row counts.

### 3. Aggregate

Group records by entity to calculate features.

### 4. Validate

Check duplicates and compare totals against the source.

## Small example

For an orders table, aggregate within each customer.

```sql
SELECT customer_id, COUNT(*) AS orders, SUM(total) AS spend
FROM orders
WHERE order_date >= '2026-01-01'
GROUP BY customer_id;
```

## Real project use

An orders table contains customer IDs, dates and totals. Inspect missing values, aggregate spend by customer and verify the totals against the input.

### Try it

Use the SQL for analytics workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: A many to many join can multiply rows.

## Common mistakes

- A many to many join can multiply rows.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Join stage in SQL for analytics?</summary>

Join tables on stable keys and check row counts.

</details>

<details><summary>What happens at the Aggregate stage in SQL for analytics?</summary>

Group records by entity to calculate features.

</details>

<details><summary>What happens at the Validate stage in SQL for analytics?</summary>

Check duplicates and compare totals against the source.

</details>

## Quick revision

- **Filter:** Select rows within the intended time window.
- **Join:** Join tables on stable keys and check row counts.
- **Aggregate:** Group records by entity to calculate features.
- **Validate:** Check duplicates and compare totals against the source.
- **Pitfall:** A many to many join can multiply rows.
