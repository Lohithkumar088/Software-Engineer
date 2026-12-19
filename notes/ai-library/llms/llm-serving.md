# LLM serving and batching

> Balance latency and throughput for concurrent requests.

## In one line

Balance latency and throughput for concurrent requests.

## How it works

### 1. Queue

Accept requests with token and resource limits.

### 2. Prefill

Process prompts and allocate cache memory.

### 3. Batch

Schedule decoding across active requests as slots become available.

### 4. Measure

Track time to first token, output speed and tail latency.

## Worked scenario

A model answers a question about a short passage. Track prompt tokens, generated tokens, cache use and the effect of a longer context.

For this lesson, trace the scenario through Queue → Prefill → Batch → Measure. Identify the input and output of each stage.

## Watch out

Large batches can improve throughput while increasing latency.

## Try it

Use the LLM serving and batching workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Large batches can improve throughput while increasing latency.

## Quick revision

- **Queue:** Accept requests with token and resource limits.
- **Prefill:** Process prompts and allocate cache memory.
- **Batch:** Schedule decoding across active requests as slots become available.
- **Measure:** Track time to first token, output speed and tail latency.
- **Pitfall:** Large batches can improve throughput while increasing latency.

## Interview questions

<details><summary>What happens at the Prefill stage in LLM serving and batching?</summary>

Process prompts and allocate cache memory.

</details>

<details><summary>What happens at the Batch stage in LLM serving and batching?</summary>

Schedule decoding across active requests as slots become available.

</details>

<details><summary>What happens at the Measure stage in LLM serving and batching?</summary>

Track time to first token, output speed and tail latency.

</details>
