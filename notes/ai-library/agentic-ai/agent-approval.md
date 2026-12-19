# Human approval and limits

> Add approval gates for actions with lasting effects.

## In one line

Add approval gates for actions with lasting effects.

## Real-life analogy

A coordinator assigns tasks to specialists and checks their results.

## Why it exists

A support assistant can read approved articles and propose a ticket update. Limit its tools, record decisions and require approval for changes.

## How it works

### 1. Classify

Separate read only actions from changes with external impact.

### 2. Propose

Show the intended action and its scope to the reviewer.

### 3. Approve

Execute only after the required authorization is recorded.

### 4. Recover

Track results and handle retries without duplicate actions.

## Small example

Trace Classify → Propose → Approve → Recover using the scenario below. Identify the input and output of each stage.

## Real project use

A support assistant can read approved articles and propose a ticket update. Limit its tools, record decisions and require approval for changes.

### Try it

Use the Human approval and limits workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: A model's confidence is not authorization.

## Common mistakes

- A model's confidence is not authorization.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Propose stage in Human approval and limits?</summary>

Show the intended action and its scope to the reviewer.

</details>

<details><summary>What happens at the Approve stage in Human approval and limits?</summary>

Execute only after the required authorization is recorded.

</details>

<details><summary>What happens at the Recover stage in Human approval and limits?</summary>

Track results and handle retries without duplicate actions.

</details>

## Quick revision

- **Classify:** Separate read only actions from changes with external impact.
- **Propose:** Show the intended action and its scope to the reviewer.
- **Approve:** Execute only after the required authorization is recorded.
- **Recover:** Track results and handle retries without duplicate actions.
- **Pitfall:** A model's confidence is not authorization.
