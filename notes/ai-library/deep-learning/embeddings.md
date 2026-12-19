# Representation learning

> Use learned vectors to compare similar items.

## In one line

Use learned vectors to compare similar items.

## Real-life analogy

A series of filters extracts increasingly complex patterns from an image.

## Why it exists

An image classifier distinguishes bicycles from cars. Trace pixel tensors through learned filters and compare predictions with labels on unseen images.

## How it works

### 1. Encode

Map text or items into a shared vector space.

### 2. Train

Optimize an objective that brings related pairs closer.

### 3. Compare

Measure similarity using a metric appropriate to the embedding model.

### 4. Evaluate

Check nearest neighbors against labeled examples.

## Small example

Trace Encode → Train → Compare → Evaluate using the scenario below. Identify the input and output of each stage.

## Real project use

An image classifier distinguishes bicycles from cars. Trace pixel tensors through learned filters and compare predictions with labels on unseen images.

### Try it

Use the Representation learning workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Embedding similarity is not factual equivalence.

## Common mistakes

- Embedding similarity is not factual equivalence.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Train stage in Representation learning?</summary>

Optimize an objective that brings related pairs closer.

</details>

<details><summary>What happens at the Compare stage in Representation learning?</summary>

Measure similarity using a metric appropriate to the embedding model.

</details>

<details><summary>What happens at the Evaluate stage in Representation learning?</summary>

Check nearest neighbors against labeled examples.

</details>

## Quick revision

- **Encode:** Map text or items into a shared vector space.
- **Train:** Optimize an objective that brings related pairs closer.
- **Compare:** Measure similarity using a metric appropriate to the embedding model.
- **Evaluate:** Check nearest neighbors against labeled examples.
- **Pitfall:** Embedding similarity is not factual equivalence.
