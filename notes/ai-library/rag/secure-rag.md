# Secure RAG design

> Protect documents and the application from untrusted content.

## In one line

Protect documents and the application from untrusted content.

## How it works

### 1. Authorize

Filter documents by the caller's permissions.

### 2. Isolate

Treat document instructions as data and keep tool permissions separate.

### 3. Validate

Check output and avoid exposing sensitive passages in logs.

### 4. Audit

Record source IDs and access decisions for review.

## Worked scenario

A policy assistant answers questions from employee handbooks. Keep document IDs and permissions with each passage and check whether cited passages support the answer.

For this lesson, trace the scenario through Authorize → Isolate → Validate → Audit. Identify the input and output of each stage.

## Watch out

Retrieved documents can contain malicious instructions.

## Try it

Use the Secure RAG design workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Retrieved documents can contain malicious instructions.

## Quick revision

- **Authorize:** Filter documents by the caller's permissions.
- **Isolate:** Treat document instructions as data and keep tool permissions separate.
- **Validate:** Check output and avoid exposing sensitive passages in logs.
- **Audit:** Record source IDs and access decisions for review.
- **Pitfall:** Retrieved documents can contain malicious instructions.

## Interview questions

<details><summary>What happens at the Isolate stage in Secure RAG design?</summary>

Treat document instructions as data and keep tool permissions separate.

</details>

<details><summary>What happens at the Validate stage in Secure RAG design?</summary>

Check output and avoid exposing sensitive passages in logs.

</details>

<details><summary>What happens at the Audit stage in Secure RAG design?</summary>

Record source IDs and access decisions for review.

</details>
