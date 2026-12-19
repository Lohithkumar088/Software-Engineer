# Gradient boosting

> Build an ensemble by correcting the current model's errors.

## In one line

Build an ensemble by correcting the current model's errors.

## Real-life analogy

A student practices on exercises and takes an exam on unseen questions.

## Why it exists

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

## How it works

### 1. Baseline

Start with a simple constant prediction.

### 2. Residual

Compute the negative loss gradient for each example.

### 3. Add

Fit a small tree to that signal and scale its contribution.

### 4. Repeat

Add trees until validation performance stops improving.

### Deeper explanation

For squared error, the negative gradient is proportional to the residual. Each new tree approximates that signal. A learning rate shrinks each tree's contribution so the ensemble changes gradually.

**Practice check:** If the current prediction is 10, the next tree predicts a correction of 4 and the learning rate is 0.1, the updated prediction is 10.4.

## Small example

Trace Baseline → Residual → Add → Repeat using the scenario below. Identify the input and output of each stage.

## Real project use

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

### Try it

Use the Gradient boosting workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Too many trees or a large learning rate can overfit.

## Common mistakes

- Too many trees or a large learning rate can overfit.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Residual stage in Gradient boosting?</summary>

Compute the negative loss gradient for each example.

</details>

<details><summary>What happens at the Add stage in Gradient boosting?</summary>

Fit a small tree to that signal and scale its contribution.

</details>

<details><summary>What happens at the Repeat stage in Gradient boosting?</summary>

Add trees until validation performance stops improving.

</details>

## Quick revision

- **Baseline:** Start with a simple constant prediction.
- **Residual:** Compute the negative loss gradient for each example.
- **Add:** Fit a small tree to that signal and scale its contribution.
- **Repeat:** Add trees until validation performance stops improving.
- **Pitfall:** Too many trees or a large learning rate can overfit.
