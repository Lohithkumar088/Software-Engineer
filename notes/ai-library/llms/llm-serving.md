# LLM serving and batching

> Balance latency and throughput for concurrent requests.

## In one line

Balance latency and throughput for concurrent requests.

## Real-life analogy

A text writer repeatedly chooses the next piece of text using the context so far.

## Why it exists

A model answers a question about a short passage. Track prompt tokens, generated tokens, cache use and the effect of a longer context.

## How it works

### 1. Queue

Accept requests with token and resource limits.

### 2. Prefill

Process prompts and allocate cache memory.

### 3. Batch

Schedule decoding across active requests as slots become available.

### 4. Measure

Track time to first token, output speed and tail latency.

## Small example

Trace Queue → Prefill → Batch → Measure using the scenario below. Identify the input and output of each stage.

## Real project use

A model answers a question about a short passage. Track prompt tokens, generated tokens, cache use and the effect of a longer context.

### Try it

Use the LLM serving and batching workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Large batches can improve throughput while increasing latency.

## Common mistakes

- Large batches can improve throughput while increasing latency.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Prefill stage in LLM serving and batching?</summary>

Process prompts and allocate cache memory.

</details>

<details><summary>What happens at the Batch stage in LLM serving and batching?</summary>

Schedule decoding across active requests as slots become available.

</details>

<details><summary>What happens at the Measure stage in LLM serving and batching?</summary>

Track time to first token, output speed and tail latency.

</details>

## Quick revision

- **Queue:** Accept requests with token and resource limits.
- **Prefill:** Process prompts and allocate cache memory.
- **Batch:** Schedule decoding across active requests as slots become available.
- **Measure:** Track time to first token, output speed and tail latency.
- **Pitfall:** Large batches can improve throughput while increasing latency.
