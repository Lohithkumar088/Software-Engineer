# Model based evaluation

> Use a model judge with a clear rubric and human calibration.

## In one line

Use a model judge with a clear rubric and human calibration.

## Real-life analogy

A draft assistant proposes text that an editor checks before publication.

## Why it exists

A support application drafts a short answer from a product question. Check factual claims, output format and escalation behavior before showing the draft.

## How it works

### 1. Define

Specify criteria and examples for each score.

### 2. Judge

Ask the evaluator to score candidate outputs against evidence.

### 3. Calibrate

Compare judgments with human labels on a sample.

### 4. Inspect

Track disagreement and evaluate changes on held out cases.

## Small example

Trace Define → Judge → Calibrate → Inspect using the scenario below. Identify the input and output of each stage.

## Real project use

A support application drafts a short answer from a product question. Check factual claims, output format and escalation behavior before showing the draft.

### Try it

Use the Model based evaluation workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: A judge can prefer verbosity or its own model's style.

## Common mistakes

- A judge can prefer verbosity or its own model's style.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Judge stage in Model based evaluation?</summary>

Ask the evaluator to score candidate outputs against evidence.

</details>

<details><summary>What happens at the Calibrate stage in Model based evaluation?</summary>

Compare judgments with human labels on a sample.

</details>

<details><summary>What happens at the Inspect stage in Model based evaluation?</summary>

Track disagreement and evaluate changes on held out cases.

</details>

## Quick revision

- **Define:** Specify criteria and examples for each score.
- **Judge:** Ask the evaluator to score candidate outputs against evidence.
- **Calibrate:** Compare judgments with human labels on a sample.
- **Inspect:** Track disagreement and evaluate changes on held out cases.
- **Pitfall:** A judge can prefer verbosity or its own model's style.
