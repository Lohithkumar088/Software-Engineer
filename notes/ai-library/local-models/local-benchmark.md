# Benchmarking local models

> Compare models using repeatable tasks and hardware settings.

## In one line

Compare models using repeatable tasks and hardware settings.

## Real-life analogy

Packing a suitcase requires room for both the contents and the container.

## Why it exists

A laptop needs a local code assistant. Compare two compatible model artifacts on the same prompts while recording memory use and latency.

## How it works

### 1. Prepare

Select representative prompts and record the hardware configuration.

### 2. Run

Warm up each model and repeat measurements with fixed settings.

### 3. Score

Record task quality, latency, throughput and peak memory.

### 4. Report

Compare results and note context size and runtime versions.

## Small example

Trace Prepare → Run → Score → Report using the scenario below. Identify the input and output of each stage.

## Real project use

A laptop needs a local code assistant. Compare two compatible model artifacts on the same prompts while recording memory use and latency.

### Try it

Use the Benchmarking local models workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: A single short prompt is not a reliable benchmark.

## Common mistakes

- A single short prompt is not a reliable benchmark.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Run stage in Benchmarking local models?</summary>

Warm up each model and repeat measurements with fixed settings.

</details>

<details><summary>What happens at the Score stage in Benchmarking local models?</summary>

Record task quality, latency, throughput and peak memory.

</details>

<details><summary>What happens at the Report stage in Benchmarking local models?</summary>

Compare results and note context size and runtime versions.

</details>

## Quick revision

- **Prepare:** Select representative prompts and record the hardware configuration.
- **Run:** Warm up each model and repeat measurements with fixed settings.
- **Score:** Record task quality, latency, throughput and peak memory.
- **Report:** Compare results and note context size and runtime versions.
- **Pitfall:** A single short prompt is not a reliable benchmark.
