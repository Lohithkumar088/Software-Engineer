# Query rewriting and reranking

> Improve candidate ordering for ambiguous questions.

## In one line

Improve candidate ordering for ambiguous questions.

## How it works

### 1. Rewrite

Resolve conversational references into a standalone search query.

### 2. Retrieve

Fetch a wider candidate set from the index.

### 3. Rerank

Score query passage pairs with a reranker.

### 4. Select

Pass the highest ranked evidence within the context budget.

## Worked scenario

A policy assistant answers questions from employee handbooks. Keep document IDs and permissions with each passage and check whether cited passages support the answer.

For this lesson, trace the scenario through Rewrite → Retrieve → Rerank → Select. Identify the input and output of each stage.

## Watch out

A rewrite can alter the user's intent, so preserve the original query.

## Try it

Use the Query rewriting and reranking workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: A rewrite can alter the user's intent, so preserve the original query.

## Quick revision

- **Rewrite:** Resolve conversational references into a standalone search query.
- **Retrieve:** Fetch a wider candidate set from the index.
- **Rerank:** Score query passage pairs with a reranker.
- **Select:** Pass the highest ranked evidence within the context budget.
- **Pitfall:** A rewrite can alter the user's intent, so preserve the original query.

## Interview questions

<details><summary>What happens at the Retrieve stage in Query rewriting and reranking?</summary>

Fetch a wider candidate set from the index.

</details>

<details><summary>What happens at the Rerank stage in Query rewriting and reranking?</summary>

Score query passage pairs with a reranker.

</details>

<details><summary>What happens at the Select stage in Query rewriting and reranking?</summary>

Pass the highest ranked evidence within the context budget.

</details>
