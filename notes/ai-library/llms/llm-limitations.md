# LLM limitations

> Identify hallucinations, context limits and verification needs.

## In one line

Identify hallucinations, context limits and verification needs.

## Real-life analogy

A text writer repeatedly chooses the next piece of text using the context so far.

## Why it exists

A model answers a question about a short passage. Track prompt tokens, generated tokens, cache use and the effect of a longer context.

## How it works

### 1. Ask

Define a question with an independently verifiable answer.

### 2. Generate

Observe a response generated from model context.

### 3. Verify

Check claims against trusted sources or executable checks.

### 4. Improve

Add retrieval, constraints or human review where needed.

## Small example

Trace Ask → Generate → Verify → Improve using the scenario below. Identify the input and output of each stage.

## Real project use

A model answers a question about a short passage. Track prompt tokens, generated tokens, cache use and the effect of a longer context.

### Try it

Use the LLM limitations workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: A confident answer is not evidence that a claim is true.

## Common mistakes

- A confident answer is not evidence that a claim is true.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Generate stage in LLM limitations?</summary>

Observe a response generated from model context.

</details>

<details><summary>What happens at the Verify stage in LLM limitations?</summary>

Check claims against trusted sources or executable checks.

</details>

<details><summary>What happens at the Improve stage in LLM limitations?</summary>

Add retrieval, constraints or human review where needed.

</details>

## Quick revision

- **Ask:** Define a question with an independently verifiable answer.
- **Generate:** Observe a response generated from model context.
- **Verify:** Check claims against trusted sources or executable checks.
- **Improve:** Add retrieval, constraints or human review where needed.
- **Pitfall:** A confident answer is not evidence that a claim is true.
