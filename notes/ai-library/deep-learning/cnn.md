# Convolutional networks

> See how filters detect spatial patterns in images.

## In one line

See how filters detect spatial patterns in images.

## Real-life analogy

A series of filters extracts increasingly complex patterns from an image.

## Why it exists

An image classifier distinguishes bicycles from cars. Trace pixel tensors through learned filters and compare predictions with labels on unseen images.

## How it works

### 1. Image

Represent an image as a height by width by channel tensor.

### 2. Filter

Slide learned kernels over local regions to form feature maps.

### 3. Pool

Downsample or use strided convolutions to reduce spatial size.

### 4. Predict

Aggregate features and produce class scores.

## Small example

Trace Image → Filter → Pool → Predict using the scenario below. Identify the input and output of each stage.

## Real project use

An image classifier distinguishes bicycles from cars. Trace pixel tensors through learned filters and compare predictions with labels on unseen images.

### Try it

Use the Convolutional networks workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Padding and stride change output dimensions.

## Common mistakes

- Padding and stride change output dimensions.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Filter stage in Convolutional networks?</summary>

Slide learned kernels over local regions to form feature maps.

</details>

<details><summary>What happens at the Pool stage in Convolutional networks?</summary>

Downsample or use strided convolutions to reduce spatial size.

</details>

<details><summary>What happens at the Predict stage in Convolutional networks?</summary>

Aggregate features and produce class scores.

</details>

## Quick revision

- **Image:** Represent an image as a height by width by channel tensor.
- **Filter:** Slide learned kernels over local regions to form feature maps.
- **Pool:** Downsample or use strided convolutions to reduce spatial size.
- **Predict:** Aggregate features and produce class scores.
- **Pitfall:** Padding and stride change output dimensions.
