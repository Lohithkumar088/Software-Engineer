# Edge AI

> Run inference near the data source.

## In one line

Run inference near the data source.

## Real-life analogy

A navigation app represents roads and compares possible routes to a destination.

## Why it exists

A help desk routes tickets to a team. Compare a fixed keyword rule with a learned classifier and check mistakes before allowing automatic routing.

## How it works

### 1. Prepare

Select a model that fits the device's memory and power budget.

### 2. Package

Convert it to a supported runtime format.

### 3. Infer

Process sensor input locally and handle device failures.

### 4. Update

Distribute signed model versions and monitor performance.

## Small example

Trace Prepare → Package → Infer → Update using the scenario below. Identify the input and output of each stage.

## Real project use

A help desk routes tickets to a team. Compare a fixed keyword rule with a learned classifier and check mistakes before allowing automatic routing.

### Try it

Use the Edge AI workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Device constraints can differ greatly from development hardware.

## Common mistakes

- Device constraints can differ greatly from development hardware.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Package stage in Edge AI?</summary>

Convert it to a supported runtime format.

</details>

<details><summary>What happens at the Infer stage in Edge AI?</summary>

Process sensor input locally and handle device failures.

</details>

<details><summary>What happens at the Update stage in Edge AI?</summary>

Distribute signed model versions and monitor performance.

</details>

## Quick revision

- **Prepare:** Select a model that fits the device's memory and power budget.
- **Package:** Convert it to a supported runtime format.
- **Infer:** Process sensor input locally and handle device failures.
- **Update:** Distribute signed model versions and monitor performance.
- **Pitfall:** Device constraints can differ greatly from development hardware.
