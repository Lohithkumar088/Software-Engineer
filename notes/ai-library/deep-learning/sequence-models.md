# Sequence models

> Compare recurrent processing with attention based sequence models.

## In one line

Compare recurrent processing with attention based sequence models.

## Real-life analogy

A series of filters extracts increasingly complex patterns from an image.

## Why it exists

An image classifier distinguishes bicycles from cars. Trace pixel tensors through learned filters and compare predictions with labels on unseen images.

## How it works

### 1. Tokens

Convert the sequence into vectors.

### 2. State

An RNN updates a hidden state one position at a time.

### 3. Memory

LSTM gates help control what information is retained.

### 4. Output

Use the hidden representation for a sequence prediction.

## Small example

Trace Tokens → State → Memory → Output using the scenario below. Identify the input and output of each stage.

## Real project use

An image classifier distinguishes bicycles from cars. Trace pixel tensors through learned filters and compare predictions with labels on unseen images.

### Try it

Use the Sequence models workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Sequential recurrence limits parallelism during training.

## Common mistakes

- Sequential recurrence limits parallelism during training.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the State stage in Sequence models?</summary>

An RNN updates a hidden state one position at a time.

</details>

<details><summary>What happens at the Memory stage in Sequence models?</summary>

LSTM gates help control what information is retained.

</details>

<details><summary>What happens at the Output stage in Sequence models?</summary>

Use the hidden representation for a sequence prediction.

</details>

## Quick revision

- **Tokens:** Convert the sequence into vectors.
- **State:** An RNN updates a hidden state one position at a time.
- **Memory:** LSTM gates help control what information is retained.
- **Output:** Use the hidden representation for a sequence prediction.
- **Pitfall:** Sequential recurrence limits parallelism during training.
