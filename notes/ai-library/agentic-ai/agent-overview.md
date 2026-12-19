# Agents and workflows

> Distinguish a fixed workflow from a tool using agent.

## In one line

Distinguish a fixed workflow from a tool using agent.

## How it works

### 1. Goal

Define a bounded task and available tools.

### 2. Plan

Choose a next action based on the current state.

### 3. Observe

Run an authorized tool and inspect its result.

### 4. Stop

Return an answer or stop at a step and cost limit.

## Worked scenario

A support assistant can read approved articles and propose a ticket update. Limit its tools, record decisions and require approval for changes.

For this lesson, trace the scenario through Goal → Plan → Observe → Stop. Identify the input and output of each stage.

## Watch out

An agent loop needs explicit stopping conditions.

## Try it

Use the Agents and workflows workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: An agent loop needs explicit stopping conditions.

## Quick revision

- **Goal:** Define a bounded task and available tools.
- **Plan:** Choose a next action based on the current state.
- **Observe:** Run an authorized tool and inspect its result.
- **Stop:** Return an answer or stop at a step and cost limit.
- **Pitfall:** An agent loop needs explicit stopping conditions.

## Interview questions

<details><summary>What happens at the Plan stage in Agents and workflows?</summary>

Choose a next action based on the current state.

</details>

<details><summary>What happens at the Observe stage in Agents and workflows?</summary>

Run an authorized tool and inspect its result.

</details>

<details><summary>What happens at the Stop stage in Agents and workflows?</summary>

Return an answer or stop at a step and cost limit.

</details>
