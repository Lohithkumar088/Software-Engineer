# Model formats and runtimes

> Understand model artifacts and runtime compatibility.

## In one line

Understand model artifacts and runtime compatibility.

## Real-life analogy

Packing a suitcase requires room for both the contents and the container.

## Why it exists

A laptop needs a local code assistant. Compare two compatible model artifacts on the same prompts while recording memory use and latency.

## How it works

### 1. Inspect

Identify the architecture, tokenizer and artifact format.

### 2. Match

Choose a runtime that supports the architecture and format.

### 3. Load

Load the model and confirm its tokenizer and prompt template.

### 4. Verify

Run a known prompt and inspect output and resource use.

## Small example

Trace Inspect → Match → Load → Verify using the scenario below. Identify the input and output of each stage.

## Real project use

A laptop needs a local code assistant. Compare two compatible model artifacts on the same prompts while recording memory use and latency.

### Try it

Use the Model formats and runtimes workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: A file extension alone does not guarantee runtime compatibility.

## Common mistakes

- A file extension alone does not guarantee runtime compatibility.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Match stage in Model formats and runtimes?</summary>

Choose a runtime that supports the architecture and format.

</details>

<details><summary>What happens at the Load stage in Model formats and runtimes?</summary>

Load the model and confirm its tokenizer and prompt template.

</details>

<details><summary>What happens at the Verify stage in Model formats and runtimes?</summary>

Run a known prompt and inspect output and resource use.

</details>

## Quick revision

- **Inspect:** Identify the architecture, tokenizer and artifact format.
- **Match:** Choose a runtime that supports the architecture and format.
- **Load:** Load the model and confirm its tokenizer and prompt template.
- **Verify:** Run a known prompt and inspect output and resource use.
- **Pitfall:** A file extension alone does not guarantee runtime compatibility.
