# Vector databases

> Store embeddings and retrieve neighbors with filters.

## In one line

Store embeddings and retrieve neighbors with filters.

## How it works

### 1. Insert

Store vectors with stable document IDs and metadata.

### 2. Index

Choose an exact or approximate nearest neighbor index.

### 3. Search

Query with a compatible vector and authorization filters.

### 4. Measure

Compare recall and latency as the index grows.

## Worked scenario

A policy assistant answers questions from employee handbooks. Keep document IDs and permissions with each passage and check whether cited passages support the answer.

For this lesson, trace the scenario through Insert → Index → Search → Measure. Identify the input and output of each stage.

## Watch out

Approximate search can miss true nearest neighbors.

## Try it

Use the Vector databases workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Approximate search can miss true nearest neighbors.

## Quick revision

- **Insert:** Store vectors with stable document IDs and metadata.
- **Index:** Choose an exact or approximate nearest neighbor index.
- **Search:** Query with a compatible vector and authorization filters.
- **Measure:** Compare recall and latency as the index grows.
- **Pitfall:** Approximate search can miss true nearest neighbors.

## Interview questions

<details><summary>What happens at the Index stage in Vector databases?</summary>

Choose an exact or approximate nearest neighbor index.

</details>

<details><summary>What happens at the Search stage in Vector databases?</summary>

Query with a compatible vector and authorization filters.

</details>

<details><summary>What happens at the Measure stage in Vector databases?</summary>

Compare recall and latency as the index grows.

</details>
