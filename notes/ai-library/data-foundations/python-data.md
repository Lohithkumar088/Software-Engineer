# Python for data work

> Load, inspect and transform a small table with pandas.

## In one line

Load, inspect and transform a small table with pandas.

## Real-life analogy

A ledger is useful only when its rows and totals can be checked against the receipts.

## Why it exists

An orders table contains customer IDs, dates and totals. Inspect missing values, aggregate spend by customer and verify the totals against the input.

## How it works

### 1. Load

Read a CSV with explicit types where needed.

### 2. Inspect

Review columns, missing values and representative rows.

### 3. Transform

Filter rows and derive a new column using vectorized operations.

### 4. Export

Save a cleaned table without the accidental index column.

## Small example

Trace Load → Inspect → Transform → Export using the scenario below. Identify the input and output of each stage.

## Real project use

An orders table contains customer IDs, dates and totals. Inspect missing values, aggregate spend by customer and verify the totals against the input.

### Try it

Use the Python for data work workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Check types after parsing dates and numeric fields.

## Common mistakes

- Check types after parsing dates and numeric fields.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Inspect stage in Python for data work?</summary>

Review columns, missing values and representative rows.

</details>

<details><summary>What happens at the Transform stage in Python for data work?</summary>

Filter rows and derive a new column using vectorized operations.

</details>

<details><summary>What happens at the Export stage in Python for data work?</summary>

Save a cleaned table without the accidental index column.

</details>

## Quick revision

- **Load:** Read a CSV with explicit types where needed.
- **Inspect:** Review columns, missing values and representative rows.
- **Transform:** Filter rows and derive a new column using vectorized operations.
- **Export:** Save a cleaned table without the accidental index column.
- **Pitfall:** Check types after parsing dates and numeric fields.
