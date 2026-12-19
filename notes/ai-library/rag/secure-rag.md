# Secure RAG design

> Protect documents and the application from untrusted content.

## In one line

Protect documents and the application from untrusted content.

## Real-life analogy

A librarian finds relevant pages before a researcher writes a sourced answer.

## Why it exists

A policy assistant answers questions from employee handbooks. Keep document IDs and permissions with each passage and check whether cited passages support the answer.

## How it works

### 1. Authorize

Filter documents by the caller's permissions.

### 2. Isolate

Treat document instructions as data and keep tool permissions separate.

### 3. Validate

Check output and avoid exposing sensitive passages in logs.

### 4. Audit

Record source IDs and access decisions for review.

## Small example

Trace Authorize → Isolate → Validate → Audit using the scenario below. Identify the input and output of each stage.

## Real project use

A policy assistant answers questions from employee handbooks. Keep document IDs and permissions with each passage and check whether cited passages support the answer.

### Try it

Use the Secure RAG design workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Retrieved documents can contain malicious instructions.

## Common mistakes

- Retrieved documents can contain malicious instructions.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Isolate stage in Secure RAG design?</summary>

Treat document instructions as data and keep tool permissions separate.

</details>

<details><summary>What happens at the Validate stage in Secure RAG design?</summary>

Check output and avoid exposing sensitive passages in logs.

</details>

<details><summary>What happens at the Audit stage in Secure RAG design?</summary>

Record source IDs and access decisions for review.

</details>

## Quick revision

- **Authorize:** Filter documents by the caller's permissions.
- **Isolate:** Treat document instructions as data and keep tool permissions separate.
- **Validate:** Check output and avoid exposing sensitive passages in logs.
- **Audit:** Record source IDs and access decisions for review.
- **Pitfall:** Retrieved documents can contain malicious instructions.
