# Ridge and Lasso regression

> Control coefficient size with penalties.

## In one line

Control coefficient size with penalties.

## How it works

### 1. Fit

Start with a linear regression baseline.

### 2. Penalize

Ridge uses an L2 penalty while Lasso uses L1.

### 3. Tune

Choose penalty strength on validation data after scaling.

### 4. Inspect

Compare coefficients and held out error.

## Worked scenario

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

For this lesson, trace the scenario through Fit → Penalize → Tune → Inspect. Identify the input and output of each stage.

## Watch out

Correlated features can make Lasso selection unstable.

## Try it

Use the Ridge and Lasso regression workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Correlated features can make Lasso selection unstable.

## Quick revision

- **Fit:** Start with a linear regression baseline.
- **Penalize:** Ridge uses an L2 penalty while Lasso uses L1.
- **Tune:** Choose penalty strength on validation data after scaling.
- **Inspect:** Compare coefficients and held out error.
- **Pitfall:** Correlated features can make Lasso selection unstable.

## Interview questions

<details><summary>What happens at the Penalize stage in Ridge and Lasso regression?</summary>

Ridge uses an L2 penalty while Lasso uses L1.

</details>

<details><summary>What happens at the Tune stage in Ridge and Lasso regression?</summary>

Choose penalty strength on validation data after scaling.

</details>

<details><summary>What happens at the Inspect stage in Ridge and Lasso regression?</summary>

Compare coefficients and held out error.

</details>
