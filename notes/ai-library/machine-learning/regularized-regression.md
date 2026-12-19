# Ridge and Lasso regression

> Control coefficient size with penalties.

## In one line

Control coefficient size with penalties.

## Real-life analogy

A student practices on exercises and takes an exam on unseen questions.

## Why it exists

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

## How it works

### 1. Fit

Start with a linear regression baseline.

### 2. Penalize

Ridge uses an L2 penalty while Lasso uses L1.

### 3. Tune

Choose penalty strength on validation data after scaling.

### 4. Inspect

Compare coefficients and held out error.

## Small example

Trace Fit → Penalize → Tune → Inspect using the scenario below. Identify the input and output of each stage.

## Real project use

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

### Try it

Use the Ridge and Lasso regression workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Correlated features can make Lasso selection unstable.

## Common mistakes

- Correlated features can make Lasso selection unstable.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Penalize stage in Ridge and Lasso regression?</summary>

Ridge uses an L2 penalty while Lasso uses L1.

</details>

<details><summary>What happens at the Tune stage in Ridge and Lasso regression?</summary>

Choose penalty strength on validation data after scaling.

</details>

<details><summary>What happens at the Inspect stage in Ridge and Lasso regression?</summary>

Compare coefficients and held out error.

</details>

## Quick revision

- **Fit:** Start with a linear regression baseline.
- **Penalize:** Ridge uses an L2 penalty while Lasso uses L1.
- **Tune:** Choose penalty strength on validation data after scaling.
- **Inspect:** Compare coefficients and held out error.
- **Pitfall:** Correlated features can make Lasso selection unstable.
