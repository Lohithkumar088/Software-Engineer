# Event driven AI

> Trigger predictions when an application event arrives.

## In one line

Trigger predictions when an application event arrives.

## How it works

### 1. Event

An order event arrives with a stable event ID.

### 2. Queue

Validate and enqueue the event for a worker.

### 3. Predict

Run the model and publish a scored result.

### 4. Handle

Deduplicate retries and send failed events to a review queue.

## Worked scenario

A help desk routes tickets to a team. Compare a fixed keyword rule with a learned classifier and check mistakes before allowing automatic routing.

For this lesson, trace the scenario through Event → Queue → Predict → Handle. Identify the input and output of each stage.

## Watch out

A repeated event can cause duplicate side effects.

## Try it

Use the Event driven AI workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: A repeated event can cause duplicate side effects.

## Quick revision

- **Event:** An order event arrives with a stable event ID.
- **Queue:** Validate and enqueue the event for a worker.
- **Predict:** Run the model and publish a scored result.
- **Handle:** Deduplicate retries and send failed events to a review queue.
- **Pitfall:** A repeated event can cause duplicate side effects.

## Interview questions

<details><summary>What happens at the Queue stage in Event driven AI?</summary>

Validate and enqueue the event for a worker.

</details>

<details><summary>What happens at the Predict stage in Event driven AI?</summary>

Run the model and publish a scored result.

</details>

<details><summary>What happens at the Handle stage in Event driven AI?</summary>

Deduplicate retries and send failed events to a review queue.

</details>
