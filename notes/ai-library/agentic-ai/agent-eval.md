# Agent evaluation and audit

> Measure task completion and inspect action traces.

## In one line

Measure task completion and inspect action traces.

## How it works

### 1. Cases

Define tasks with expected outcomes and allowed actions.

### 2. Trace

Record tool calls, results, costs and errors.

### 3. Score

Measure success and policy violations across cases.

### 4. Improve

Review failures and update the harness with regression cases.

## Worked scenario

A support assistant can read approved articles and propose a ticket update. Limit its tools, record decisions and require approval for changes.

For this lesson, trace the scenario through Cases → Trace → Score → Improve. Identify the input and output of each stage.

## Watch out

Do not log secrets or full sensitive tool responses.

## Try it

Use the Agent evaluation and audit workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Do not log secrets or full sensitive tool responses.

## Quick revision

- **Cases:** Define tasks with expected outcomes and allowed actions.
- **Trace:** Record tool calls, results, costs and errors.
- **Score:** Measure success and policy violations across cases.
- **Improve:** Review failures and update the harness with regression cases.
- **Pitfall:** Do not log secrets or full sensitive tool responses.

## Interview questions

<details><summary>What happens at the Trace stage in Agent evaluation and audit?</summary>

Record tool calls, results, costs and errors.

</details>

<details><summary>What happens at the Score stage in Agent evaluation and audit?</summary>

Measure success and policy violations across cases.

</details>

<details><summary>What happens at the Improve stage in Agent evaluation and audit?</summary>

Review failures and update the harness with regression cases.

</details>
