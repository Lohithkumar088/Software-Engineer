# Grounded answers and citations

> Make answer provenance and abstention visible.

## In one line

Make answer provenance and abstention visible.

## Real-life analogy

A librarian finds relevant pages before a researcher writes a sourced answer.

## Why it exists

A policy assistant answers questions from employee handbooks. Keep document IDs and permissions with each passage and check whether cited passages support the answer.

## How it works

### 1. Context

Attach source identifiers to retrieved passages.

### 2. Generate

Ask for an answer using the supplied evidence and source IDs.

### 3. Verify

Check whether claims are supported by the cited passages.

### 4. Abstain

Return an insufficient evidence response when support is missing.

## Small example

Trace Context → Generate → Verify → Abstain using the scenario below. Identify the input and output of each stage.

## Real project use

A policy assistant answers questions from employee handbooks. Keep document IDs and permissions with each passage and check whether cited passages support the answer.

### Try it

Use the Grounded answers and citations workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: A citation can be real while failing to support the claim.

## Common mistakes

- A citation can be real while failing to support the claim.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Generate stage in Grounded answers and citations?</summary>

Ask for an answer using the supplied evidence and source IDs.

</details>

<details><summary>What happens at the Verify stage in Grounded answers and citations?</summary>

Check whether claims are supported by the cited passages.

</details>

<details><summary>What happens at the Abstain stage in Grounded answers and citations?</summary>

Return an insufficient evidence response when support is missing.

</details>

## Quick revision

- **Context:** Attach source identifiers to retrieved passages.
- **Generate:** Ask for an answer using the supplied evidence and source IDs.
- **Verify:** Check whether claims are supported by the cited passages.
- **Abstain:** Return an insufficient evidence response when support is missing.
- **Pitfall:** A citation can be real while failing to support the claim.
