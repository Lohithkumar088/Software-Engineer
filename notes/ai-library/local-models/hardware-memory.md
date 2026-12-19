# Memory and hardware planning

> Estimate whether weights and context fit in available memory.

## In one line

Estimate whether weights and context fit in available memory.

## How it works

### 1. Weights

Estimate raw weight storage from parameter count and bits per weight.

### 2. Cache

Allow additional memory for attention cache and runtime buffers.

### 3. Place

Choose CPU, GPU or supported unified memory placement.

### 4. Measure

Observe peak memory under realistic context lengths.

## Deeper explanation

Raw weight size is only a lower bound. Runtime buffers and the KV cache also consume memory, and quantization formats include metadata. Measure peak use at the intended context length.

## Practice check

Estimate raw size for 3 billion parameters at 8 bits: 3 decimal GB, before runtime overhead.

## Worked scenario

A laptop needs a local code assistant. Compare two compatible model artifacts on the same prompts while recording memory use and latency.

For this lesson, trace the scenario through Weights → Cache → Place → Measure. Identify the input and output of each stage.

## Small example

Estimate raw weight size only; runtime and cache need extra memory.

```python
parameters = 7_000_000_000
for bits in [16, 8, 4]:
    print(bits, round(parameters * bits / 8 / 1e9, 2), 'GB')
```

## Watch out

File size alone is not the full runtime memory requirement.

## Try it

Use the Memory and hardware planning workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: File size alone is not the full runtime memory requirement.

## Quick revision

- **Weights:** Estimate raw weight storage from parameter count and bits per weight.
- **Cache:** Allow additional memory for attention cache and runtime buffers.
- **Place:** Choose CPU, GPU or supported unified memory placement.
- **Measure:** Observe peak memory under realistic context lengths.
- **Pitfall:** File size alone is not the full runtime memory requirement.

## Interview questions

<details><summary>What happens at the Cache stage in Memory and hardware planning?</summary>

Allow additional memory for attention cache and runtime buffers.

</details>

<details><summary>What happens at the Place stage in Memory and hardware planning?</summary>

Choose CPU, GPU or supported unified memory placement.

</details>

<details><summary>What happens at the Measure stage in Memory and hardware planning?</summary>

Observe peak memory under realistic context lengths.

</details>
