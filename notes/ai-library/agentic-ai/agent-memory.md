# Agent memory

> Separate conversation context from durable memory.

## In one line

Separate conversation context from durable memory.

## How it works

### 1. Context

Keep the recent turns needed for the current task.

### 2. Store

Persist only useful data under a clear retention policy.

### 3. Retrieve

Fetch relevant authorized memories for the next turn.

### 4. Forget

Allow correction and deletion of stored information.

## Worked scenario

A support assistant can read approved articles and propose a ticket update. Limit its tools, record decisions and require approval for changes.

For this lesson, trace the scenario through Context → Store → Retrieve → Forget. Identify the input and output of each stage.

## Watch out

Memory can preserve errors and sensitive data.

## Try it

Use the Agent memory workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Memory can preserve errors and sensitive data.

## Quick revision

- **Context:** Keep the recent turns needed for the current task.
- **Store:** Persist only useful data under a clear retention policy.
- **Retrieve:** Fetch relevant authorized memories for the next turn.
- **Forget:** Allow correction and deletion of stored information.
- **Pitfall:** Memory can preserve errors and sensitive data.

## Interview questions

<details><summary>What happens at the Store stage in Agent memory?</summary>

Persist only useful data under a clear retention policy.

</details>

<details><summary>What happens at the Retrieve stage in Agent memory?</summary>

Fetch relevant authorized memories for the next turn.

</details>

<details><summary>What happens at the Forget stage in Agent memory?</summary>

Allow correction and deletion of stored information.

</details>
