# Nearest neighbors

> Classify a sample using nearby training examples.

## In one line

Classify a sample using nearby training examples.

## Real-life analogy

A student practices on exercises and takes an exam on unseen questions.

## Why it exists

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

## How it works

### 1. Scale

Fit feature scaling on the training split.

### 2. Measure

Compute distances from the query to training samples.

### 3. Vote

Choose K neighbors and aggregate their labels.

### 4. Tune

Compare K values on validation data.

## Small example

Trace Scale → Measure → Vote → Tune using the scenario below. Identify the input and output of each stage.

## Real project use

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

### Try it

Use the Nearest neighbors workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Distance becomes less informative in high dimensions.

## Common mistakes

- Distance becomes less informative in high dimensions.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Measure stage in Nearest neighbors?</summary>

Compute distances from the query to training samples.

</details>

<details><summary>What happens at the Vote stage in Nearest neighbors?</summary>

Choose K neighbors and aggregate their labels.

</details>

<details><summary>What happens at the Tune stage in Nearest neighbors?</summary>

Compare K values on validation data.

</details>

## Quick revision

- **Scale:** Fit feature scaling on the training split.
- **Measure:** Compute distances from the query to training samples.
- **Vote:** Choose K neighbors and aggregate their labels.
- **Tune:** Compare K values on validation data.
- **Pitfall:** Distance becomes less informative in high dimensions.
