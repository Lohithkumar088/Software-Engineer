# t-SNE and UMAP

> Visualize local relationships in high dimensional data.

## In one line

Visualize local relationships in high dimensional data.

## Real-life analogy

A student practices on exercises and takes an exam on unseen questions.

## Why it exists

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

## How it works

### 1. Prepare

Scale features and select a representative sample.

### 2. Embed

Use t-SNE or UMAP to map neighbors into a lower dimensional space.

### 3. Compare

Vary neighborhood settings and random seeds.

### 4. Interpret

Inspect local patterns alongside original features.

## Small example

Trace Prepare → Embed → Compare → Interpret using the scenario below. Identify the input and output of each stage.

## Real project use

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

### Try it

Use the t-SNE and UMAP workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Distances between distant clusters may not be meaningful.

## Common mistakes

- Distances between distant clusters may not be meaningful.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Embed stage in t-SNE and UMAP?</summary>

Use t-SNE or UMAP to map neighbors into a lower dimensional space.

</details>

<details><summary>What happens at the Compare stage in t-SNE and UMAP?</summary>

Vary neighborhood settings and random seeds.

</details>

<details><summary>What happens at the Interpret stage in t-SNE and UMAP?</summary>

Inspect local patterns alongside original features.

</details>

## Quick revision

- **Prepare:** Scale features and select a representative sample.
- **Embed:** Use t-SNE or UMAP to map neighbors into a lower dimensional space.
- **Compare:** Vary neighborhood settings and random seeds.
- **Interpret:** Inspect local patterns alongside original features.
- **Pitfall:** Distances between distant clusters may not be meaningful.
