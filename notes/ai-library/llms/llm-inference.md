# Autoregressive inference

> Follow next token generation and the KV cache.

## In one line

Follow next token generation and the KV cache.

## Real-life analogy

A text writer repeatedly chooses the next piece of text using the context so far.

## Why it exists

A model answers a question about a short passage. Track prompt tokens, generated tokens, cache use and the effect of a longer context.

## How it works

### 1. Prefill

Process prompt tokens and compute attention keys and values.

### 2. Predict

Read logits for the next token.

### 3. Cache

Reuse stored keys and values as each new token is generated.

### 4. Stop

End on a stop token or the generation limit.

## Small example

Trace Prefill → Predict → Cache → Stop using the scenario below. Identify the input and output of each stage.

## Real project use

A model answers a question about a short passage. Track prompt tokens, generated tokens, cache use and the effect of a longer context.

### Try it

Use the Autoregressive inference workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Long contexts increase cache memory and prefill cost.

## Common mistakes

- Long contexts increase cache memory and prefill cost.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Predict stage in Autoregressive inference?</summary>

Read logits for the next token.

</details>

<details><summary>What happens at the Cache stage in Autoregressive inference?</summary>

Reuse stored keys and values as each new token is generated.

</details>

<details><summary>What happens at the Stop stage in Autoregressive inference?</summary>

End on a stop token or the generation limit.

</details>

## Quick revision

- **Prefill:** Process prompt tokens and compute attention keys and values.
- **Predict:** Read logits for the next token.
- **Cache:** Reuse stored keys and values as each new token is generated.
- **Stop:** End on a stop token or the generation limit.
- **Pitfall:** Long contexts increase cache memory and prefill cost.
