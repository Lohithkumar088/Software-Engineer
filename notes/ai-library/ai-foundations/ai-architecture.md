# AI system architecture

> Separate data, model and application responsibilities.

## In one line

Separate data, model and application responsibilities.

## Real-life analogy

A navigation app represents roads and compares possible routes to a destination.

## Why it exists

A help desk routes tickets to a team. Compare a fixed keyword rule with a learned classifier and check mistakes before allowing automatic routing.

## How it works

### 1. Ingest

Collect and validate data with clear access rules.

### 2. Train

Build and evaluate a model against a baseline.

### 3. Serve

Expose predictions through a versioned interface.

### 4. Observe

Monitor quality, latency and failure rates in production.

## Small example

Trace Ingest → Train → Serve → Observe using the scenario below. Identify the input and output of each stage.

## Real project use

A help desk routes tickets to a team. Compare a fixed keyword rule with a learned classifier and check mistakes before allowing automatic routing.

### Try it

Use the AI system architecture workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: A good offline score does not guarantee production value.

## Common mistakes

- A good offline score does not guarantee production value.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Train stage in AI system architecture?</summary>

Build and evaluate a model against a baseline.

</details>

<details><summary>What happens at the Serve stage in AI system architecture?</summary>

Expose predictions through a versioned interface.

</details>

<details><summary>What happens at the Observe stage in AI system architecture?</summary>

Monitor quality, latency and failure rates in production.

</details>

## Quick revision

- **Ingest:** Collect and validate data with clear access rules.
- **Train:** Build and evaluate a model against a baseline.
- **Serve:** Expose predictions through a versioned interface.
- **Observe:** Monitor quality, latency and failure rates in production.
- **Pitfall:** A good offline score does not guarantee production value.
