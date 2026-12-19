# LLM training and alignment

> Separate pretraining, instruction tuning and preference optimization.

## In one line

Separate pretraining, instruction tuning and preference optimization.

## Real-life analogy

A text writer repeatedly chooses the next piece of text using the context so far.

## Why it exists

A model answers a question about a short passage. Track prompt tokens, generated tokens, cache use and the effect of a longer context.

## How it works

### 1. Pretrain

Learn next token prediction from large text collections.

### 2. Instruct

Train on examples of instructions and desired responses.

### 3. Align

Use preference data with methods such as supervised tuning or preference optimization.

### 4. Evaluate

Measure capabilities and unwanted behavior on held out tasks.

## Small example

Trace Pretrain → Instruct → Align → Evaluate using the scenario below. Identify the input and output of each stage.

## Real project use

A model answers a question about a short passage. Track prompt tokens, generated tokens, cache use and the effect of a longer context.

### Try it

Use the LLM training and alignment workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Training data can contain errors and biases.

## Common mistakes

- Training data can contain errors and biases.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Instruct stage in LLM training and alignment?</summary>

Train on examples of instructions and desired responses.

</details>

<details><summary>What happens at the Align stage in LLM training and alignment?</summary>

Use preference data with methods such as supervised tuning or preference optimization.

</details>

<details><summary>What happens at the Evaluate stage in LLM training and alignment?</summary>

Measure capabilities and unwanted behavior on held out tasks.

</details>

## Quick revision

- **Pretrain:** Learn next token prediction from large text collections.
- **Instruct:** Train on examples of instructions and desired responses.
- **Align:** Use preference data with methods such as supervised tuning or preference optimization.
- **Evaluate:** Measure capabilities and unwanted behavior on held out tasks.
- **Pitfall:** Training data can contain errors and biases.
