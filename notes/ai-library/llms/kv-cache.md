# Key value cache

> See why autoregressive decoding stores attention state.

## In one line

See why autoregressive decoding stores attention state.

## How it works

### 1. Prefill

Compute keys and values for the prompt at each attention layer.

### 2. Store

Keep the cached tensors for earlier token positions.

### 3. Decode

Compute the next token using cached state plus the new position.

### 4. Release

Free cache memory when the request ends.

## Deeper explanation

Caching keys and values avoids recomputing earlier token representations at each decoding step. Cache memory depends on layer count, KV heads, head dimension, sequence length, batch size and precision.

## Practice check

For each layer, count both keys and values. Doubling sequence length approximately doubles the cache for a fixed model and batch.

## Worked scenario

A model answers a question about a short passage. Track prompt tokens, generated tokens, cache use and the effect of a longer context.

For this lesson, trace the scenario through Prefill → Store → Decode → Release. Identify the input and output of each stage.

## Watch out

Cache size grows with sequence length and concurrent requests.

## Try it

Use the Key value cache workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Cache size grows with sequence length and concurrent requests.

## Quick revision

- **Prefill:** Compute keys and values for the prompt at each attention layer.
- **Store:** Keep the cached tensors for earlier token positions.
- **Decode:** Compute the next token using cached state plus the new position.
- **Release:** Free cache memory when the request ends.
- **Pitfall:** Cache size grows with sequence length and concurrent requests.

## Interview questions

<details><summary>What happens at the Store stage in Key value cache?</summary>

Keep the cached tensors for earlier token positions.

</details>

<details><summary>What happens at the Decode stage in Key value cache?</summary>

Compute the next token using cached state plus the new position.

</details>

<details><summary>What happens at the Release stage in Key value cache?</summary>

Free cache memory when the request ends.

</details>
