# Safety and privacy in AI apps

> Layer controls around a generative application.

## In one line

Layer controls around a generative application.

## Real-life analogy

A draft assistant proposes text that an editor checks before publication.

## Why it exists

A support application drafts a short answer from a product question. Check factual claims, output format and escalation behavior before showing the draft.

## How it works

### 1. Minimize

Remove unnecessary sensitive data from inputs and logs.

### 2. Separate

Treat retrieved text and user content as untrusted data.

### 3. Validate

Check outputs and enforce authorization outside the model.

### 4. Review

Escalate uncertain cases and monitor abuse patterns.

## Small example

Trace Minimize → Separate → Validate → Review using the scenario below. Identify the input and output of each stage.

## Real project use

A support application drafts a short answer from a product question. Check factual claims, output format and escalation behavior before showing the draft.

### Try it

Use the Safety and privacy in AI apps workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Prompt instructions alone cannot enforce access control.

## Common mistakes

- Prompt instructions alone cannot enforce access control.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Separate stage in Safety and privacy in AI apps?</summary>

Treat retrieved text and user content as untrusted data.

</details>

<details><summary>What happens at the Validate stage in Safety and privacy in AI apps?</summary>

Check outputs and enforce authorization outside the model.

</details>

<details><summary>What happens at the Review stage in Safety and privacy in AI apps?</summary>

Escalate uncertain cases and monitor abuse patterns.

</details>

## Quick revision

- **Minimize:** Remove unnecessary sensitive data from inputs and logs.
- **Separate:** Treat retrieved text and user content as untrusted data.
- **Validate:** Check outputs and enforce authorization outside the model.
- **Review:** Escalate uncertain cases and monitor abuse patterns.
- **Pitfall:** Prompt instructions alone cannot enforce access control.
