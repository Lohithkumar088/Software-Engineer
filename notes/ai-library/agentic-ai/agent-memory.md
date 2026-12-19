# Agent memory

> Separate conversation context from durable memory.

## In one line

Separate conversation context from durable memory.

## Real-life analogy

A coordinator assigns tasks to specialists and checks their results.

## Why it exists

A support assistant can read approved articles and propose a ticket update. Limit its tools, record decisions and require approval for changes.

## How it works

### 1. Context

Keep the recent turns needed for the current task.

### 2. Store

Persist only useful data under a clear retention policy.

### 3. Retrieve

Fetch relevant authorized memories for the next turn.

### 4. Forget

Allow correction and deletion of stored information.

## Small example

Trace Context → Store → Retrieve → Forget using the scenario below. Identify the input and output of each stage.

## Real project use

A support assistant can read approved articles and propose a ticket update. Limit its tools, record decisions and require approval for changes.

### Try it

Use the Agent memory workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Memory can preserve errors and sensitive data.

## Common mistakes

- Memory can preserve errors and sensitive data.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Store stage in Agent memory?</summary>

Persist only useful data under a clear retention policy.

</details>

<details><summary>What happens at the Retrieve stage in Agent memory?</summary>

Fetch relevant authorized memories for the next turn.

</details>

<details><summary>What happens at the Forget stage in Agent memory?</summary>

Allow correction and deletion of stored information.

</details>

## Quick revision

- **Context:** Keep the recent turns needed for the current task.
- **Store:** Persist only useful data under a clear retention policy.
- **Retrieve:** Fetch relevant authorized memories for the next turn.
- **Forget:** Allow correction and deletion of stored information.
- **Pitfall:** Memory can preserve errors and sensitive data.
