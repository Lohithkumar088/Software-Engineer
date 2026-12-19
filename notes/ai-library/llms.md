# Large Language Models

> Explore tokenization, transformer inference, training and serving tradeoffs.

## In one line

Explore tokenization, transformer inference, training and serving tradeoffs.

## How it works

### 1. Tokenization and context

Trace text into token IDs and understand context limits.

### 2. LLM training and alignment

Separate pretraining, instruction tuning and preference optimization.

### 3. Autoregressive inference

Follow next token generation and the KV cache.

### 4. Mixture of experts

Understand sparse routing in an expert model.

## Worked scenario

A model answers a question about a short passage. Track prompt tokens, generated tokens, cache use and the effect of a longer context.

For this lesson, trace the scenario through Tokenization and context → LLM training and alignment → Autoregressive inference → Mixture of experts. Identify the input and output of each stage.

## Hands on lab: Context budget

Choose a model tokenizer and count tokens in a short prompt. Add a passage, reserve space for an answer and compare the total with the model's context limit.

**Check your result:** Report input and output budgets separately. Repeat with a longer passage and identify what must be removed.

## Watch out

Work through the foundations before attempting the advanced lessons.

## Try it

Use the Large Language Models workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Work through the foundations before attempting the advanced lessons.

## Quick revision

- **Tokenization and context:** Trace text into token IDs and understand context limits.
- **LLM training and alignment:** Separate pretraining, instruction tuning and preference optimization.
- **Autoregressive inference:** Follow next token generation and the KV cache.
- **Mixture of experts:** Understand sparse routing in an expert model.
- **Pitfall:** Work through the foundations before attempting the advanced lessons.

## Interview questions

<details><summary>What happens at the LLM training and alignment stage in Large Language Models?</summary>

Separate pretraining, instruction tuning and preference optimization.

</details>

<details><summary>What happens at the Autoregressive inference stage in Large Language Models?</summary>

Follow next token generation and the KV cache.

</details>

<details><summary>What happens at the Mixture of experts stage in Large Language Models?</summary>

Understand sparse routing in an expert model.

</details>
