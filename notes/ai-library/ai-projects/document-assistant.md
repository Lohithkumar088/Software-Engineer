# Document assistant

> Build a local question answering pipeline over documents.

## In one line

Build a local question answering pipeline over documents.

## How it works

### 1. Index

Parse documents and index chunks with source IDs.

### 2. Retrieve

Search using the question and filter by access rights.

### 3. Answer

Send evidence to the model and request source citations.

### 4. Evaluate

Test answerable and unanswerable questions.

## Worked scenario

Build a small prototype with a fixed evaluation set. Record the baseline, the candidate result and at least one failure case before deciding what to improve.

For this lesson, trace the scenario through Index → Retrieve → Answer → Evaluate. Identify the input and output of each stage.

## Watch out

Do not send private documents to an unapproved model endpoint.

## Try it

Use the Document assistant workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Do not send private documents to an unapproved model endpoint.

## Quick revision

- **Index:** Parse documents and index chunks with source IDs.
- **Retrieve:** Search using the question and filter by access rights.
- **Answer:** Send evidence to the model and request source citations.
- **Evaluate:** Test answerable and unanswerable questions.
- **Pitfall:** Do not send private documents to an unapproved model endpoint.

## Interview questions

<details><summary>What happens at the Retrieve stage in Document assistant?</summary>

Search using the question and filter by access rights.

</details>

<details><summary>What happens at the Answer stage in Document assistant?</summary>

Send evidence to the model and request source citations.

</details>

<details><summary>What happens at the Evaluate stage in Document assistant?</summary>

Test answerable and unanswerable questions.

</details>
