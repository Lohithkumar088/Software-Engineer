# Regularization and generalization

> Control overfitting in neural networks.

## In one line

Control overfitting in neural networks.

## Real-life analogy

A series of filters extracts increasingly complex patterns from an image.

## Why it exists

An image classifier distinguishes bicycles from cars. Trace pixel tensors through learned filters and compare predictions with labels on unseen images.

## How it works

### 1. Observe

Compare training and validation losses across epochs.

### 2. Regularize

Apply weight decay or dropout during training.

### 3. Augment

Create plausible training variations that preserve labels.

### 4. Select

Use validation results for early stopping and evaluate once on test data.

## Small example

Trace Observe → Regularize → Augment → Select using the scenario below. Identify the input and output of each stage.

## Real project use

An image classifier distinguishes bicycles from cars. Trace pixel tensors through learned filters and compare predictions with labels on unseen images.

### Try it

Use the Regularization and generalization workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Data augmentation can change the label if applied carelessly.

## Common mistakes

- Data augmentation can change the label if applied carelessly.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Regularize stage in Regularization and generalization?</summary>

Apply weight decay or dropout during training.

</details>

<details><summary>What happens at the Augment stage in Regularization and generalization?</summary>

Create plausible training variations that preserve labels.

</details>

<details><summary>What happens at the Select stage in Regularization and generalization?</summary>

Use validation results for early stopping and evaluate once on test data.

</details>

## Quick revision

- **Observe:** Compare training and validation losses across epochs.
- **Regularize:** Apply weight decay or dropout during training.
- **Augment:** Create plausible training variations that preserve labels.
- **Select:** Use validation results for early stopping and evaluate once on test data.
- **Pitfall:** Data augmentation can change the label if applied carelessly.
