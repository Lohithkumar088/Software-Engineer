# ReAct workflows

> Combine action selection with observations in a bounded loop.

## In one line

Combine action selection with observations in a bounded loop.

## Real-life analogy

A coordinator assigns tasks to specialists and checks their results.

## Why it exists

A support assistant can read approved articles and propose a ticket update. Limit its tools, record decisions and require approval for changes.

## How it works

### 1. Goal

Define the task and the permitted tools.

### 2. Act

Select a tool action from the current observations.

### 3. Observe

Inspect the tool result and update the task state.

### 4. Decide

Return a result or take another bounded action.

## Small example

Trace Goal → Act → Observe → Decide using the scenario below. Identify the input and output of each stage.

## Real project use

A support assistant can read approved articles and propose a ticket update. Limit its tools, record decisions and require approval for changes.

### Try it

Use the ReAct workflows workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Record tool results and decisions without requiring private reasoning traces.

## Common mistakes

- Record tool results and decisions without requiring private reasoning traces.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Act stage in ReAct workflows?</summary>

Select a tool action from the current observations.

</details>

<details><summary>What happens at the Observe stage in ReAct workflows?</summary>

Inspect the tool result and update the task state.

</details>

<details><summary>What happens at the Decide stage in ReAct workflows?</summary>

Return a result or take another bounded action.

</details>

## Quick revision

- **Goal:** Define the task and the permitted tools.
- **Act:** Select a tool action from the current observations.
- **Observe:** Inspect the tool result and update the task state.
- **Decide:** Return a result or take another bounded action.
- **Pitfall:** Record tool results and decisions without requiring private reasoning traces.
