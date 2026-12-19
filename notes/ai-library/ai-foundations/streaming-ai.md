# Streaming AI systems

> Process continuously arriving data with bounded state.

## In one line

Process continuously arriving data with bounded state.

## Real-life analogy

A navigation app represents roads and compares possible routes to a destination.

## Why it exists

A help desk routes tickets to a team. Compare a fixed keyword rule with a learned classifier and check mistakes before allowing automatic routing.

## How it works

### 1. Ingest

Read timestamped sensor events from a stream.

### 2. Window

Aggregate a time window and handle late events.

### 3. Score

Apply the model to each window of features.

### 4. Publish

Emit scores and monitor processing lag.

## Small example

Trace Ingest → Window → Score → Publish using the scenario below. Identify the input and output of each stage.

## Real project use

A help desk routes tickets to a team. Compare a fixed keyword rule with a learned classifier and check mistakes before allowing automatic routing.

### Try it

Use the Streaming AI systems workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Late events can change an earlier window's result.

## Common mistakes

- Late events can change an earlier window's result.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Window stage in Streaming AI systems?</summary>

Aggregate a time window and handle late events.

</details>

<details><summary>What happens at the Score stage in Streaming AI systems?</summary>

Apply the model to each window of features.

</details>

<details><summary>What happens at the Publish stage in Streaming AI systems?</summary>

Emit scores and monitor processing lag.

</details>

## Quick revision

- **Ingest:** Read timestamped sensor events from a stream.
- **Window:** Aggregate a time window and handle late events.
- **Score:** Apply the model to each window of features.
- **Publish:** Emit scores and monitor processing lag.
- **Pitfall:** Late events can change an earlier window's result.
