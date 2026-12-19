# NumPy and arrays

> Understand shapes and vectorized numerical operations.

## In one line

Understand shapes and vectorized numerical operations.

## Real-life analogy

A ledger is useful only when its rows and totals can be checked against the receipts.

## Why it exists

An orders table contains customer IDs, dates and totals. Inspect missing values, aggregate spend by customer and verify the totals against the input.

## How it works

### 1. Create

Create arrays with explicit dimensions and numeric types.

### 2. Shape

Inspect shape and align axes before combining arrays.

### 3. Compute

Use broadcasting and vectorized operations for elementwise work.

### 4. Reduce

Aggregate along a chosen axis and inspect the result.

## Small example

Requires NumPy. Inspect shapes before broadcasting.

```python
import numpy as np
X = np.array([[1., 2.], [3., 4.]])
mean = X.mean(axis=0)
print(X.shape, mean.shape)
print(X - mean)
```

## Real project use

An orders table contains customer IDs, dates and totals. Inspect missing values, aggregate spend by customer and verify the totals against the input.

### Try it

Use the NumPy and arrays workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Broadcasting can silently produce an unintended shape.

## Common mistakes

- Broadcasting can silently produce an unintended shape.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Shape stage in NumPy and arrays?</summary>

Inspect shape and align axes before combining arrays.

</details>

<details><summary>What happens at the Compute stage in NumPy and arrays?</summary>

Use broadcasting and vectorized operations for elementwise work.

</details>

<details><summary>What happens at the Reduce stage in NumPy and arrays?</summary>

Aggregate along a chosen axis and inspect the result.

</details>

## Quick revision

- **Create:** Create arrays with explicit dimensions and numeric types.
- **Shape:** Inspect shape and align axes before combining arrays.
- **Compute:** Use broadcasting and vectorized operations for elementwise work.
- **Reduce:** Aggregate along a chosen axis and inspect the result.
- **Pitfall:** Broadcasting can silently produce an unintended shape.
