# PCA and dimensionality reduction

> Project correlated features onto fewer directions.

## In one line

Project correlated features onto fewer directions.

## How it works

### 1. Center

Center training features and scale if units differ.

### 2. Directions

Find orthogonal directions of greatest variance.

### 3. Project

Keep a chosen number of components and project samples.

### 4. Assess

Review explained variance and downstream performance.

## Deeper explanation

PCA finds orthogonal directions that capture variance in centered data. The explained variance ratio compares each component's variance with total variance. Fit PCA on training data only.

## Practice check

If component variances are 6, 3 and 1, the first two explain 90% of total variance.

## Worked scenario

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

For this lesson, trace the scenario through Center → Directions → Project → Assess. Identify the input and output of each stage.

## Watch out

High variance does not always mean predictive value.

## Try it

Use the PCA and dimensionality reduction workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: High variance does not always mean predictive value.

## Quick revision

- **Center:** Center training features and scale if units differ.
- **Directions:** Find orthogonal directions of greatest variance.
- **Project:** Keep a chosen number of components and project samples.
- **Assess:** Review explained variance and downstream performance.
- **Pitfall:** High variance does not always mean predictive value.

## Interview questions

<details><summary>What happens at the Directions stage in PCA and dimensionality reduction?</summary>

Find orthogonal directions of greatest variance.

</details>

<details><summary>What happens at the Project stage in PCA and dimensionality reduction?</summary>

Keep a chosen number of components and project samples.

</details>

<details><summary>What happens at the Assess stage in PCA and dimensionality reduction?</summary>

Review explained variance and downstream performance.

</details>
