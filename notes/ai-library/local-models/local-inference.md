# Local inference settings

> Tune context and generation limits for interactive use.

## In one line

Tune context and generation limits for interactive use.

## Real-life analogy

Packing a suitcase requires room for both the contents and the container.

## Why it exists

A laptop needs a local code assistant. Compare two compatible model artifacts on the same prompts while recording memory use and latency.

## How it works

### 1. Budget

Set a context limit that leaves memory for generation.

### 2. Generate

Choose output token limits and sampling settings.

### 3. Observe

Measure time to first token and tokens per second.

### 4. Tune

Change one setting at a time and evaluate output quality.

## Small example

Trace Budget → Generate → Observe → Tune using the scenario below. Identify the input and output of each stage.

## Real project use

A laptop needs a local code assistant. Compare two compatible model artifacts on the same prompts while recording memory use and latency.

### Try it

Use the Local inference settings workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Increasing context length can sharply increase memory use.

## Common mistakes

- Increasing context length can sharply increase memory use.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Generate stage in Local inference settings?</summary>

Choose output token limits and sampling settings.

</details>

<details><summary>What happens at the Observe stage in Local inference settings?</summary>

Measure time to first token and tokens per second.

</details>

<details><summary>What happens at the Tune stage in Local inference settings?</summary>

Change one setting at a time and evaluate output quality.

</details>

## Quick revision

- **Budget:** Set a context limit that leaves memory for generation.
- **Generate:** Choose output token limits and sampling settings.
- **Observe:** Measure time to first token and tokens per second.
- **Tune:** Change one setting at a time and evaluate output quality.
- **Pitfall:** Increasing context length can sharply increase memory use.
