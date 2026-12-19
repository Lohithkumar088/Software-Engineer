# RAG fundamentals

> Trace a question through retrieval and answer generation.

## In one line

Trace a question through retrieval and answer generation.

## Real-life analogy

A librarian finds relevant pages before a researcher writes a sourced answer.

## Why it exists

A policy assistant answers questions from employee handbooks. Keep document IDs and permissions with each passage and check whether cited passages support the answer.

## How it works

### 1. Ingest

Extract text from documents and split it into useful passages.

### 2. Index

Store passages with embeddings and source metadata.

### 3. Retrieve

Search for passages relevant to the question.

### 4. Generate

Give the model selected passages and request cited answers.

## Small example

Trace Ingest → Index → Retrieve → Generate using the scenario below. Identify the input and output of each stage.

## Real project use

A policy assistant answers questions from employee handbooks. Keep document IDs and permissions with each passage and check whether cited passages support the answer.

### Try it

Use the RAG fundamentals workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Retrieval does not guarantee that the answer is supported.

## Common mistakes

- Retrieval does not guarantee that the answer is supported.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Index stage in RAG fundamentals?</summary>

Store passages with embeddings and source metadata.

</details>

<details><summary>What happens at the Retrieve stage in RAG fundamentals?</summary>

Search for passages relevant to the question.

</details>

<details><summary>What happens at the Generate stage in RAG fundamentals?</summary>

Give the model selected passages and request cited answers.

</details>

## Quick revision

- **Ingest:** Extract text from documents and split it into useful passages.
- **Index:** Store passages with embeddings and source metadata.
- **Retrieve:** Search for passages relevant to the question.
- **Generate:** Give the model selected passages and request cited answers.
- **Pitfall:** Retrieval does not guarantee that the answer is supported.
