# Vector databases

> Store embeddings and retrieve neighbors with filters.

## In one line

Store embeddings and retrieve neighbors with filters.

## Real-life analogy

A librarian finds relevant pages before a researcher writes a sourced answer.

## Why it exists

A policy assistant answers questions from employee handbooks. Keep document IDs and permissions with each passage and check whether cited passages support the answer.

## How it works

### 1. Insert

Store vectors with stable document IDs and metadata.

### 2. Index

Choose an exact or approximate nearest neighbor index.

### 3. Search

Query with a compatible vector and authorization filters.

### 4. Measure

Compare recall and latency as the index grows.

## Small example

Trace Insert → Index → Search → Measure using the scenario below. Identify the input and output of each stage.

## Real project use

A policy assistant answers questions from employee handbooks. Keep document IDs and permissions with each passage and check whether cited passages support the answer.

### Try it

Use the Vector databases workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Approximate search can miss true nearest neighbors.

## Common mistakes

- Approximate search can miss true nearest neighbors.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Index stage in Vector databases?</summary>

Choose an exact or approximate nearest neighbor index.

</details>

<details><summary>What happens at the Search stage in Vector databases?</summary>

Query with a compatible vector and authorization filters.

</details>

<details><summary>What happens at the Measure stage in Vector databases?</summary>

Compare recall and latency as the index grows.

</details>

## Quick revision

- **Insert:** Store vectors with stable document IDs and metadata.
- **Index:** Choose an exact or approximate nearest neighbor index.
- **Search:** Query with a compatible vector and authorization filters.
- **Measure:** Compare recall and latency as the index grows.
- **Pitfall:** Approximate search can miss true nearest neighbors.
