# Document assistant

> Build a local question answering pipeline over documents.

## In one line

Build a local question answering pipeline over documents.

## Real-life analogy

A pilot project checks a small measurable outcome before a larger rollout.

## Why it exists

Build a small prototype with a fixed evaluation set. Record the baseline, the candidate result and at least one failure case before deciding what to improve.

## How it works

### 1. Index

Parse documents and index chunks with source IDs.

### 2. Retrieve

Search using the question and filter by access rights.

### 3. Answer

Send evidence to the model and request source citations.

### 4. Evaluate

Test answerable and unanswerable questions.

## Small example

Trace Index → Retrieve → Answer → Evaluate using the scenario below. Identify the input and output of each stage.

## Real project use

Build a small prototype with a fixed evaluation set. Record the baseline, the candidate result and at least one failure case before deciding what to improve.

### Try it

Use the Document assistant workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Do not send private documents to an unapproved model endpoint.

## Common mistakes

- Do not send private documents to an unapproved model endpoint.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Retrieve stage in Document assistant?</summary>

Search using the question and filter by access rights.

</details>

<details><summary>What happens at the Answer stage in Document assistant?</summary>

Send evidence to the model and request source citations.

</details>

<details><summary>What happens at the Evaluate stage in Document assistant?</summary>

Test answerable and unanswerable questions.

</details>

## Quick revision

- **Index:** Parse documents and index chunks with source IDs.
- **Retrieve:** Search using the question and filter by access rights.
- **Answer:** Send evidence to the model and request source citations.
- **Evaluate:** Test answerable and unanswerable questions.
- **Pitfall:** Do not send private documents to an unapproved model endpoint.
