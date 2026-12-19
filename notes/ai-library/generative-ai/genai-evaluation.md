# Evaluating generative systems

> Measure task success beyond a single subjective example.

## In one line

Measure task success beyond a single subjective example.

## Real-life analogy

A draft assistant proposes text that an editor checks before publication.

## Why it exists

A support application drafts a short answer from a product question. Check factual claims, output format and escalation behavior before showing the draft.

## How it works

### 1. Dataset

Collect representative prompts with expected behavior.

### 2. Rubric

Define correctness, relevance and safety criteria.

### 3. Score

Use human review and task metrics on held out cases.

### 4. Track

Compare versions and investigate regressions by category.

## Small example

Trace Dataset → Rubric → Score → Track using the scenario below. Identify the input and output of each stage.

## Real project use

A support application drafts a short answer from a product question. Check factual claims, output format and escalation behavior before showing the draft.

### Try it

Use the Evaluating generative systems workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: An automated judge may favor particular styles or model outputs.

## Common mistakes

- An automated judge may favor particular styles or model outputs.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Rubric stage in Evaluating generative systems?</summary>

Define correctness, relevance and safety criteria.

</details>

<details><summary>What happens at the Score stage in Evaluating generative systems?</summary>

Use human review and task metrics on held out cases.

</details>

<details><summary>What happens at the Track stage in Evaluating generative systems?</summary>

Compare versions and investigate regressions by category.

</details>

## Quick revision

- **Dataset:** Collect representative prompts with expected behavior.
- **Rubric:** Define correctness, relevance and safety criteria.
- **Score:** Use human review and task metrics on held out cases.
- **Track:** Compare versions and investigate regressions by category.
- **Pitfall:** An automated judge may favor particular styles or model outputs.
