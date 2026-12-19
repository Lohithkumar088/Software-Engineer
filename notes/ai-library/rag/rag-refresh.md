# Index refresh and operations

> Keep a document index current and observable.

## In one line

Keep a document index current and observable.

## How it works

### 1. Detect

Identify changed or deleted documents using stable IDs and versions.

### 2. Update

Replace old chunks and remove deleted entries.

### 3. Publish

Switch to a consistent index version after validation.

### 4. Monitor

Track freshness, search latency and retrieval failures.

## Worked scenario

A policy assistant answers questions from employee handbooks. Keep document IDs and permissions with each passage and check whether cited passages support the answer.

For this lesson, trace the scenario through Detect → Update → Publish → Monitor. Identify the input and output of each stage.

## Watch out

An append only refresh can leave deleted content searchable.

## Try it

Use the Index refresh and operations workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: An append only refresh can leave deleted content searchable.

## Quick revision

- **Detect:** Identify changed or deleted documents using stable IDs and versions.
- **Update:** Replace old chunks and remove deleted entries.
- **Publish:** Switch to a consistent index version after validation.
- **Monitor:** Track freshness, search latency and retrieval failures.
- **Pitfall:** An append only refresh can leave deleted content searchable.

## Interview questions

<details><summary>What happens at the Update stage in Index refresh and operations?</summary>

Replace old chunks and remove deleted entries.

</details>

<details><summary>What happens at the Publish stage in Index refresh and operations?</summary>

Switch to a consistent index version after validation.

</details>

<details><summary>What happens at the Monitor stage in Index refresh and operations?</summary>

Track freshness, search latency and retrieval failures.

</details>
