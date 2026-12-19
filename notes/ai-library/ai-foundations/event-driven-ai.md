# Event driven AI

> Trigger predictions when an application event arrives.

## In one line

Trigger predictions when an application event arrives.

## Real-life analogy

A navigation app represents roads and compares possible routes to a destination.

## Why it exists

A help desk routes tickets to a team. Compare a fixed keyword rule with a learned classifier and check mistakes before allowing automatic routing.

## How it works

### 1. Event

An order event arrives with a stable event ID.

### 2. Queue

Validate and enqueue the event for a worker.

### 3. Predict

Run the model and publish a scored result.

### 4. Handle

Deduplicate retries and send failed events to a review queue.

## Small example

Trace Event → Queue → Predict → Handle using the scenario below. Identify the input and output of each stage.

## Real project use

A help desk routes tickets to a team. Compare a fixed keyword rule with a learned classifier and check mistakes before allowing automatic routing.

### Try it

Use the Event driven AI workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: A repeated event can cause duplicate side effects.

## Common mistakes

- A repeated event can cause duplicate side effects.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Queue stage in Event driven AI?</summary>

Validate and enqueue the event for a worker.

</details>

<details><summary>What happens at the Predict stage in Event driven AI?</summary>

Run the model and publish a scored result.

</details>

<details><summary>What happens at the Handle stage in Event driven AI?</summary>

Deduplicate retries and send failed events to a review queue.

</details>

## Quick revision

- **Event:** An order event arrives with a stable event ID.
- **Queue:** Validate and enqueue the event for a worker.
- **Predict:** Run the model and publish a scored result.
- **Handle:** Deduplicate retries and send failed events to a review queue.
- **Pitfall:** A repeated event can cause duplicate side effects.
