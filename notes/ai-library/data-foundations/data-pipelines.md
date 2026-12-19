# Data pipelines

> Create repeatable ingestion and validation stages.

## In one line

Create repeatable ingestion and validation stages.

## Real-life analogy

A ledger is useful only when its rows and totals can be checked against the receipts.

## Why it exists

An orders table contains customer IDs, dates and totals. Inspect missing values, aggregate spend by customer and verify the totals against the input.

## How it works

### 1. Ingest

Read versioned data from a known source.

### 2. Validate

Check schema, ranges and freshness before transformation.

### 3. Transform

Apply deterministic cleaning and feature logic.

### 4. Publish

Write versioned outputs and record lineage.

## Small example

Trace Ingest → Validate → Transform → Publish using the scenario below. Identify the input and output of each stage.

## Real project use

An orders table contains customer IDs, dates and totals. Inspect missing values, aggregate spend by customer and verify the totals against the input.

### Try it

Use the Data pipelines workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Avoid silently accepting a changed schema.

## Common mistakes

- Avoid silently accepting a changed schema.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Validate stage in Data pipelines?</summary>

Check schema, ranges and freshness before transformation.

</details>

<details><summary>What happens at the Transform stage in Data pipelines?</summary>

Apply deterministic cleaning and feature logic.

</details>

<details><summary>What happens at the Publish stage in Data pipelines?</summary>

Write versioned outputs and record lineage.

</details>

## Quick revision

- **Ingest:** Read versioned data from a known source.
- **Validate:** Check schema, ranges and freshness before transformation.
- **Transform:** Apply deterministic cleaning and feature logic.
- **Publish:** Write versioned outputs and record lineage.
- **Pitfall:** Avoid silently accepting a changed schema.
