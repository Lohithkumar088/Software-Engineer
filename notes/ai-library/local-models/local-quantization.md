# Quantization on local devices

> Compare precision options on a constrained device.

## In one line

Compare precision options on a constrained device.

## Real-life analogy

Packing a suitcase requires room for both the contents and the container.

## Why it exists

A laptop needs a local code assistant. Compare two compatible model artifacts on the same prompts while recording memory use and latency.

## How it works

### 1. Baseline

Measure quality and speed for a reference precision.

### 2. Select

Choose a supported quantized format and bit width.

### 3. Run

Repeat the same evaluation with fixed prompts and settings.

### 4. Compare

Inspect quality, memory and speed together.

## Small example

Trace Baseline → Select → Run → Compare using the scenario below. Identify the input and output of each stage.

## Real project use

A laptop needs a local code assistant. Compare two compatible model artifacts on the same prompts while recording memory use and latency.

### Try it

Use the Quantization on local devices workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Quantization speed depends on runtime and hardware support.

## Common mistakes

- Quantization speed depends on runtime and hardware support.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Select stage in Quantization on local devices?</summary>

Choose a supported quantized format and bit width.

</details>

<details><summary>What happens at the Run stage in Quantization on local devices?</summary>

Repeat the same evaluation with fixed prompts and settings.

</details>

<details><summary>What happens at the Compare stage in Quantization on local devices?</summary>

Inspect quality, memory and speed together.

</details>

## Quick revision

- **Baseline:** Measure quality and speed for a reference precision.
- **Select:** Choose a supported quantized format and bit width.
- **Run:** Repeat the same evaluation with fixed prompts and settings.
- **Compare:** Inspect quality, memory and speed together.
- **Pitfall:** Quantization speed depends on runtime and hardware support.
