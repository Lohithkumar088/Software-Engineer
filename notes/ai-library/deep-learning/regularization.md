# Regularization and generalization

> Control overfitting in neural networks.

## In one line

Control overfitting in neural networks.

## How it works

### 1. Observe

Compare training and validation losses across epochs.

### 2. Regularize

Apply weight decay or dropout during training.

### 3. Augment

Create plausible training variations that preserve labels.

### 4. Select

Use validation results for early stopping and evaluate once on test data.

## Worked scenario

An image classifier distinguishes bicycles from cars. Trace pixel tensors through learned filters and compare predictions with labels on unseen images.

For this lesson, trace the scenario through Observe → Regularize → Augment → Select. Identify the input and output of each stage.

## Watch out

Data augmentation can change the label if applied carelessly.

## Try it

Use the Regularization and generalization workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Data augmentation can change the label if applied carelessly.

## Quick revision

- **Observe:** Compare training and validation losses across epochs.
- **Regularize:** Apply weight decay or dropout during training.
- **Augment:** Create plausible training variations that preserve labels.
- **Select:** Use validation results for early stopping and evaluate once on test data.
- **Pitfall:** Data augmentation can change the label if applied carelessly.

## Interview questions

<details><summary>What happens at the Regularize stage in Regularization and generalization?</summary>

Apply weight decay or dropout during training.

</details>

<details><summary>What happens at the Augment stage in Regularization and generalization?</summary>

Create plausible training variations that preserve labels.

</details>

<details><summary>What happens at the Select stage in Regularization and generalization?</summary>

Use validation results for early stopping and evaluate once on test data.

</details>
