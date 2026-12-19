# Adapting open models

> Decide when prompting, retrieval or adapters fit a local task.

## In one line

Decide when prompting, retrieval or adapters fit a local task.

## Real-life analogy

Packing a suitcase requires room for both the contents and the container.

## Why it exists

A laptop needs a local code assistant. Compare two compatible model artifacts on the same prompts while recording memory use and latency.

## How it works

### 1. Diagnose

Identify whether the gap is missing knowledge or behavior.

### 2. Try

Start with prompt changes or retrieval for changing facts.

### 3. Adapt

Consider a compatible adapter trained on curated examples for stable behavior.

### 4. Evaluate

Compare against the base model on held out tasks.

## Small example

Trace Diagnose → Try → Adapt → Evaluate using the scenario below. Identify the input and output of each stage.

## Real project use

A laptop needs a local code assistant. Compare two compatible model artifacts on the same prompts while recording memory use and latency.

### Try it

Use the Adapting open models workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Check base model and adapter compatibility before deployment.

## Common mistakes

- Check base model and adapter compatibility before deployment.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Try stage in Adapting open models?</summary>

Start with prompt changes or retrieval for changing facts.

</details>

<details><summary>What happens at the Adapt stage in Adapting open models?</summary>

Consider a compatible adapter trained on curated examples for stable behavior.

</details>

<details><summary>What happens at the Evaluate stage in Adapting open models?</summary>

Compare against the base model on held out tasks.

</details>

## Quick revision

- **Diagnose:** Identify whether the gap is missing knowledge or behavior.
- **Try:** Start with prompt changes or retrieval for changing facts.
- **Adapt:** Consider a compatible adapter trained on curated examples for stable behavior.
- **Evaluate:** Compare against the base model on held out tasks.
- **Pitfall:** Check base model and adapter compatibility before deployment.
