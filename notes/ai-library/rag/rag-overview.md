# RAG fundamentals

> Trace a question through retrieval and answer generation.

## In one line

Trace a question through retrieval and answer generation.

## How it works

### 1. Ingest

Extract text from documents and split it into useful passages.

### 2. Index

Store passages with embeddings and source metadata.

### 3. Retrieve

Search for passages relevant to the question.

### 4. Generate

Give the model selected passages and request cited answers.

## Worked scenario

A policy assistant answers questions from employee handbooks. Keep document IDs and permissions with each passage and check whether cited passages support the answer.

For this lesson, trace the scenario through Ingest → Index → Retrieve → Generate. Identify the input and output of each stage.

## Watch out

Retrieval does not guarantee that the answer is supported.

## Try it

Use the RAG fundamentals workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Retrieval does not guarantee that the answer is supported.

## Quick revision

- **Ingest:** Extract text from documents and split it into useful passages.
- **Index:** Store passages with embeddings and source metadata.
- **Retrieve:** Search for passages relevant to the question.
- **Generate:** Give the model selected passages and request cited answers.
- **Pitfall:** Retrieval does not guarantee that the answer is supported.

## Interview questions

<details><summary>What happens at the Index stage in RAG fundamentals?</summary>

Store passages with embeddings and source metadata.

</details>

<details><summary>What happens at the Retrieve stage in RAG fundamentals?</summary>

Search for passages relevant to the question.

</details>

<details><summary>What happens at the Generate stage in RAG fundamentals?</summary>

Give the model selected passages and request cited answers.

</details>
