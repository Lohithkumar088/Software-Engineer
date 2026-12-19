# Training and optimization

> Compare learning rates, batches and optimizers.

## In one line

Compare learning rates, batches and optimizers.

## Real-life analogy

A series of filters extracts increasingly complex patterns from an image.

## Why it exists

An image classifier distinguishes bicycles from cars. Trace pixel tensors through learned filters and compare predictions with labels on unseen images.

## How it works

### 1. Batch

Compute a loss on a minibatch of examples.

### 2. Differentiate

Calculate gradients for the batch.

### 3. Update

SGD or Adam uses gradients to update weights.

### 4. Validate

Track validation loss and adjust the learning rate or stop.

## Small example

Trace Batch → Differentiate → Update → Validate using the scenario below. Identify the input and output of each stage.

## Real project use

An image classifier distinguishes bicycles from cars. Trace pixel tensors through learned filters and compare predictions with labels on unseen images.

### Try it

Use the Training and optimization workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: A lower training loss can coincide with worse validation loss.

## Common mistakes

- A lower training loss can coincide with worse validation loss.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Differentiate stage in Training and optimization?</summary>

Calculate gradients for the batch.

</details>

<details><summary>What happens at the Update stage in Training and optimization?</summary>

SGD or Adam uses gradients to update weights.

</details>

<details><summary>What happens at the Validate stage in Training and optimization?</summary>

Track validation loss and adjust the learning rate or stop.

</details>

## Quick revision

- **Batch:** Compute a loss on a minibatch of examples.
- **Differentiate:** Calculate gradients for the batch.
- **Update:** SGD or Adam uses gradients to update weights.
- **Validate:** Track validation loss and adjust the learning rate or stop.
- **Pitfall:** A lower training loss can coincide with worse validation loss.
