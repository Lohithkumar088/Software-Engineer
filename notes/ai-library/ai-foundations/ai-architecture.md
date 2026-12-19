# AI system architecture

> Separate data, model and application responsibilities.

## In one line

Separate data, model and application responsibilities.

## How it works

### 1. Ingest

Collect and validate data with clear access rules.

### 2. Train

Build and evaluate a model against a baseline.

### 3. Serve

Expose predictions through a versioned interface.

### 4. Observe

Monitor quality, latency and failure rates in production.

## Worked scenario

A help desk routes tickets to a team. Compare a fixed keyword rule with a learned classifier and check mistakes before allowing automatic routing.

For this lesson, trace the scenario through Ingest → Train → Serve → Observe. Identify the input and output of each stage.

## Watch out

A good offline score does not guarantee production value.

## Try it

Use the AI system architecture workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: A good offline score does not guarantee production value.

## Quick revision

- **Ingest:** Collect and validate data with clear access rules.
- **Train:** Build and evaluate a model against a baseline.
- **Serve:** Expose predictions through a versioned interface.
- **Observe:** Monitor quality, latency and failure rates in production.
- **Pitfall:** A good offline score does not guarantee production value.

## Interview questions

<details><summary>What happens at the Train stage in AI system architecture?</summary>

Build and evaluate a model against a baseline.

</details>

<details><summary>What happens at the Serve stage in AI system architecture?</summary>

Expose predictions through a versioned interface.

</details>

<details><summary>What happens at the Observe stage in AI system architecture?</summary>

Monitor quality, latency and failure rates in production.

</details>
