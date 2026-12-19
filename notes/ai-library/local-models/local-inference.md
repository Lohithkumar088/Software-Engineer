# Local inference settings

> Tune context and generation limits for interactive use.

## In one line

Tune context and generation limits for interactive use.

## How it works

### 1. Budget

Set a context limit that leaves memory for generation.

### 2. Generate

Choose output token limits and sampling settings.

### 3. Observe

Measure time to first token and tokens per second.

### 4. Tune

Change one setting at a time and evaluate output quality.

## Worked scenario

A laptop needs a local code assistant. Compare two compatible model artifacts on the same prompts while recording memory use and latency.

For this lesson, trace the scenario through Budget → Generate → Observe → Tune. Identify the input and output of each stage.

## Watch out

Increasing context length can sharply increase memory use.

## Try it

Use the Local inference settings workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Increasing context length can sharply increase memory use.

## Quick revision

- **Budget:** Set a context limit that leaves memory for generation.
- **Generate:** Choose output token limits and sampling settings.
- **Observe:** Measure time to first token and tokens per second.
- **Tune:** Change one setting at a time and evaluate output quality.
- **Pitfall:** Increasing context length can sharply increase memory use.

## Interview questions

<details><summary>What happens at the Generate stage in Local inference settings?</summary>

Choose output token limits and sampling settings.

</details>

<details><summary>What happens at the Observe stage in Local inference settings?</summary>

Measure time to first token and tokens per second.

</details>

<details><summary>What happens at the Tune stage in Local inference settings?</summary>

Change one setting at a time and evaluate output quality.

</details>
