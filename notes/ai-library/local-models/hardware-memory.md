# Memory and hardware planning

> Estimate whether weights and context fit in available memory.

## In one line

Estimate whether weights and context fit in available memory.

## Real-life analogy

Packing a suitcase requires room for both the contents and the container.

## Why it exists

A laptop needs a local code assistant. Compare two compatible model artifacts on the same prompts while recording memory use and latency.

## How it works

### 1. Weights

Estimate raw weight storage from parameter count and bits per weight.

### 2. Cache

Allow additional memory for attention cache and runtime buffers.

### 3. Place

Choose CPU, GPU or supported unified memory placement.

### 4. Measure

Observe peak memory under realistic context lengths.

### Deeper explanation

Raw weight size is only a lower bound. Runtime buffers and the KV cache also consume memory, and quantization formats include metadata. Measure peak use at the intended context length.

**Practice check:** Estimate raw size for 3 billion parameters at 8 bits: 3 decimal GB, before runtime overhead.

## Small example

Estimate raw weight size only; runtime and cache need extra memory.

```python
parameters = 7_000_000_000
for bits in [16, 8, 4]:
    print(bits, round(parameters * bits / 8 / 1e9, 2), 'GB')
```

## Real project use

A laptop needs a local code assistant. Compare two compatible model artifacts on the same prompts while recording memory use and latency.

### Try it

Use the Memory and hardware planning workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: File size alone is not the full runtime memory requirement.

## Common mistakes

- File size alone is not the full runtime memory requirement.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Cache stage in Memory and hardware planning?</summary>

Allow additional memory for attention cache and runtime buffers.

</details>

<details><summary>What happens at the Place stage in Memory and hardware planning?</summary>

Choose CPU, GPU or supported unified memory placement.

</details>

<details><summary>What happens at the Measure stage in Memory and hardware planning?</summary>

Observe peak memory under realistic context lengths.

</details>

## Quick revision

- **Weights:** Estimate raw weight storage from parameter count and bits per weight.
- **Cache:** Allow additional memory for attention cache and runtime buffers.
- **Place:** Choose CPU, GPU or supported unified memory placement.
- **Measure:** Observe peak memory under realistic context lengths.
- **Pitfall:** File size alone is not the full runtime memory requirement.
