# Hybrid AI architecture

> Divide work between local and hosted models.

## In one line

Divide work between local and hosted models.

## Real-life analogy

A navigation app represents roads and compares possible routes to a destination.

## Why it exists

A help desk routes tickets to a team. Compare a fixed keyword rule with a learned classifier and check mistakes before allowing automatic routing.

## How it works

### 1. Classify

Identify data sensitivity and the task's compute needs.

### 2. Route

Send eligible requests to the appropriate local or hosted model.

### 3. Validate

Check output against the same task requirements.

### 4. Audit

Record routing decisions and resource use without logging secrets.

## Small example

Trace Classify → Route → Validate → Audit using the scenario below. Identify the input and output of each stage.

## Real project use

A help desk routes tickets to a team. Compare a fixed keyword rule with a learned classifier and check mistakes before allowing automatic routing.

### Try it

Use the Hybrid AI architecture workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: A fallback to cloud can violate a local data policy.

## Common mistakes

- A fallback to cloud can violate a local data policy.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Route stage in Hybrid AI architecture?</summary>

Send eligible requests to the appropriate local or hosted model.

</details>

<details><summary>What happens at the Validate stage in Hybrid AI architecture?</summary>

Check output against the same task requirements.

</details>

<details><summary>What happens at the Audit stage in Hybrid AI architecture?</summary>

Record routing decisions and resource use without logging secrets.

</details>

## Quick revision

- **Classify:** Identify data sensitivity and the task's compute needs.
- **Route:** Send eligible requests to the appropriate local or hosted model.
- **Validate:** Check output against the same task requirements.
- **Audit:** Record routing decisions and resource use without logging secrets.
- **Pitfall:** A fallback to cloud can violate a local data policy.
