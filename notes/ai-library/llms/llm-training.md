# LLM training and alignment

> Separate pretraining, instruction tuning and preference optimization.

## In one line

Separate pretraining, instruction tuning and preference optimization.

## How it works

### 1. Pretrain

Learn next token prediction from large text collections.

### 2. Instruct

Train on examples of instructions and desired responses.

### 3. Align

Use preference data with methods such as supervised tuning or preference optimization.

### 4. Evaluate

Measure capabilities and unwanted behavior on held out tasks.

## Worked scenario

A model answers a question about a short passage. Track prompt tokens, generated tokens, cache use and the effect of a longer context.

For this lesson, trace the scenario through Pretrain → Instruct → Align → Evaluate. Identify the input and output of each stage.

## Watch out

Training data can contain errors and biases.

## Try it

Use the LLM training and alignment workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Training data can contain errors and biases.

## Quick revision

- **Pretrain:** Learn next token prediction from large text collections.
- **Instruct:** Train on examples of instructions and desired responses.
- **Align:** Use preference data with methods such as supervised tuning or preference optimization.
- **Evaluate:** Measure capabilities and unwanted behavior on held out tasks.
- **Pitfall:** Training data can contain errors and biases.

## Interview questions

<details><summary>What happens at the Instruct stage in LLM training and alignment?</summary>

Train on examples of instructions and desired responses.

</details>

<details><summary>What happens at the Align stage in LLM training and alignment?</summary>

Use preference data with methods such as supervised tuning or preference optimization.

</details>

<details><summary>What happens at the Evaluate stage in LLM training and alignment?</summary>

Measure capabilities and unwanted behavior on held out tasks.

</details>
