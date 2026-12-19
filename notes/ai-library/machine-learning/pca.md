# PCA and dimensionality reduction

> Project correlated features onto fewer directions.

## In one line

Project correlated features onto fewer directions.

## Real-life analogy

A student practices on exercises and takes an exam on unseen questions.

## Why it exists

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

## How it works

### 1. Center

Center training features and scale if units differ.

### 2. Directions

Find orthogonal directions of greatest variance.

### 3. Project

Keep a chosen number of components and project samples.

### 4. Assess

Review explained variance and downstream performance.

### Deeper explanation

PCA finds orthogonal directions that capture variance in centered data. The explained variance ratio compares each component's variance with total variance. Fit PCA on training data only.

**Practice check:** If component variances are 6, 3 and 1, the first two explain 90% of total variance.

## Small example

Trace Center → Directions → Project → Assess using the scenario below. Identify the input and output of each stage.

## Real project use

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

### Try it

Use the PCA and dimensionality reduction workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: High variance does not always mean predictive value.

## Common mistakes

- High variance does not always mean predictive value.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Directions stage in PCA and dimensionality reduction?</summary>

Find orthogonal directions of greatest variance.

</details>

<details><summary>What happens at the Project stage in PCA and dimensionality reduction?</summary>

Keep a chosen number of components and project samples.

</details>

<details><summary>What happens at the Assess stage in PCA and dimensionality reduction?</summary>

Review explained variance and downstream performance.

</details>

## Quick revision

- **Center:** Center training features and scale if units differ.
- **Directions:** Find orthogonal directions of greatest variance.
- **Project:** Keep a chosen number of components and project samples.
- **Assess:** Review explained variance and downstream performance.
- **Pitfall:** High variance does not always mean predictive value.
