# Prompt injection defenses

> Recognize untrusted instructions in model inputs.

## In one line

Recognize untrusted instructions in model inputs.

## How it works

### 1. Receive

Treat a retrieved page or user message as untrusted content.

### 2. Separate

Keep application instructions and data distinct in the prompt.

### 3. Restrict

Authorize tools and sensitive operations in application code.

### 4. Evaluate

Test adversarial inputs and review unexpected actions.

## Worked scenario

A support application drafts a short answer from a product question. Check factual claims, output format and escalation behavior before showing the draft.

For this lesson, trace the scenario through Receive → Separate → Restrict → Evaluate. Identify the input and output of each stage.

## Watch out

Delimiters alone do not make untrusted content safe.

## Try it

Use the Prompt injection defenses workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Delimiters alone do not make untrusted content safe.

## Quick revision

- **Receive:** Treat a retrieved page or user message as untrusted content.
- **Separate:** Keep application instructions and data distinct in the prompt.
- **Restrict:** Authorize tools and sensitive operations in application code.
- **Evaluate:** Test adversarial inputs and review unexpected actions.
- **Pitfall:** Delimiters alone do not make untrusted content safe.

## Interview questions

<details><summary>What happens at the Separate stage in Prompt injection defenses?</summary>

Keep application instructions and data distinct in the prompt.

</details>

<details><summary>What happens at the Restrict stage in Prompt injection defenses?</summary>

Authorize tools and sensitive operations in application code.

</details>

<details><summary>What happens at the Evaluate stage in Prompt injection defenses?</summary>

Test adversarial inputs and review unexpected actions.

</details>
