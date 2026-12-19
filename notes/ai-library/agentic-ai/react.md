# ReAct workflows

> Combine action selection with observations in a bounded loop.

## In one line

Combine action selection with observations in a bounded loop.

## How it works

### 1. Goal

Define the task and the permitted tools.

### 2. Act

Select a tool action from the current observations.

### 3. Observe

Inspect the tool result and update the task state.

### 4. Decide

Return a result or take another bounded action.

## Worked scenario

A support assistant can read approved articles and propose a ticket update. Limit its tools, record decisions and require approval for changes.

For this lesson, trace the scenario through Goal → Act → Observe → Decide. Identify the input and output of each stage.

## Watch out

Record tool results and decisions without requiring private reasoning traces.

## Try it

Use the ReAct workflows workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Record tool results and decisions without requiring private reasoning traces.

## Quick revision

- **Goal:** Define the task and the permitted tools.
- **Act:** Select a tool action from the current observations.
- **Observe:** Inspect the tool result and update the task state.
- **Decide:** Return a result or take another bounded action.
- **Pitfall:** Record tool results and decisions without requiring private reasoning traces.

## Interview questions

<details><summary>What happens at the Act stage in ReAct workflows?</summary>

Select a tool action from the current observations.

</details>

<details><summary>What happens at the Observe stage in ReAct workflows?</summary>

Inspect the tool result and update the task state.

</details>

<details><summary>What happens at the Decide stage in ReAct workflows?</summary>

Return a result or take another bounded action.

</details>
