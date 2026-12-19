# Data pipelines

> Create repeatable ingestion and validation stages.

## In one line

Create repeatable ingestion and validation stages.

## How it works

### 1. Ingest

Read versioned data from a known source.

### 2. Validate

Check schema, ranges and freshness before transformation.

### 3. Transform

Apply deterministic cleaning and feature logic.

### 4. Publish

Write versioned outputs and record lineage.

## Worked scenario

An orders table contains customer IDs, dates and totals. Inspect missing values, aggregate spend by customer and verify the totals against the input.

For this lesson, trace the scenario through Ingest → Validate → Transform → Publish. Identify the input and output of each stage.

## Watch out

Avoid silently accepting a changed schema.

## Try it

Use the Data pipelines workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Avoid silently accepting a changed schema.

## Quick revision

- **Ingest:** Read versioned data from a known source.
- **Validate:** Check schema, ranges and freshness before transformation.
- **Transform:** Apply deterministic cleaning and feature logic.
- **Publish:** Write versioned outputs and record lineage.
- **Pitfall:** Avoid silently accepting a changed schema.

## Interview questions

<details><summary>What happens at the Validate stage in Data pipelines?</summary>

Check schema, ranges and freshness before transformation.

</details>

<details><summary>What happens at the Transform stage in Data pipelines?</summary>

Apply deterministic cleaning and feature logic.

</details>

<details><summary>What happens at the Publish stage in Data pipelines?</summary>

Write versioned outputs and record lineage.

</details>
