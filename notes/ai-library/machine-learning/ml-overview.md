# Machine learning workflow

> Follow a supervised model from labeled examples to predictions.

## In one line

Follow a supervised model from labeled examples to predictions.

## Real-life analogy

A student practices on exercises and takes an exam on unseen questions.

## Why it exists

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

## How it works

### 1. Collect

Define features and the target for a house price dataset.

### 2. Split

Hold out data before fitting any preprocessing.

### 3. Fit

Train a baseline and a candidate on training data.

### 4. Evaluate

Compare on held out data using error metrics.

## Small example

Trace Collect → Split → Fit → Evaluate using the scenario below. Identify the input and output of each stage.

## Real project use

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

### Try it

Use the Machine learning workflow workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Repeatedly tuning on the test set leaks information.

## Common mistakes

- Repeatedly tuning on the test set leaks information.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Split stage in Machine learning workflow?</summary>

Hold out data before fitting any preprocessing.

</details>

<details><summary>What happens at the Fit stage in Machine learning workflow?</summary>

Train a baseline and a candidate on training data.

</details>

<details><summary>What happens at the Evaluate stage in Machine learning workflow?</summary>

Compare on held out data using error metrics.

</details>

## Quick revision

- **Collect:** Define features and the target for a house price dataset.
- **Split:** Hold out data before fitting any preprocessing.
- **Fit:** Train a baseline and a candidate on training data.
- **Evaluate:** Compare on held out data using error metrics.
- **Pitfall:** Repeatedly tuning on the test set leaks information.
