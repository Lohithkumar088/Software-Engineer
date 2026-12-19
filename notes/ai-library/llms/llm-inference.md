# Autoregressive inference

> Follow next token generation and the KV cache.

## In one line

Follow next token generation and the KV cache.

## How it works

### 1. Prefill

Process prompt tokens and compute attention keys and values.

### 2. Predict

Read logits for the next token.

### 3. Cache

Reuse stored keys and values as each new token is generated.

### 4. Stop

End on a stop token or the generation limit.

## Worked scenario

A model answers a question about a short passage. Track prompt tokens, generated tokens, cache use and the effect of a longer context.

For this lesson, trace the scenario through Prefill → Predict → Cache → Stop. Identify the input and output of each stage.

## Watch out

Long contexts increase cache memory and prefill cost.

## Try it

Use the Autoregressive inference workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Long contexts increase cache memory and prefill cost.

## Quick revision

- **Prefill:** Process prompt tokens and compute attention keys and values.
- **Predict:** Read logits for the next token.
- **Cache:** Reuse stored keys and values as each new token is generated.
- **Stop:** End on a stop token or the generation limit.
- **Pitfall:** Long contexts increase cache memory and prefill cost.

## Interview questions

<details><summary>What happens at the Predict stage in Autoregressive inference?</summary>

Read logits for the next token.

</details>

<details><summary>What happens at the Cache stage in Autoregressive inference?</summary>

Reuse stored keys and values as each new token is generated.

</details>

<details><summary>What happens at the Stop stage in Autoregressive inference?</summary>

End on a stop token or the generation limit.

</details>
