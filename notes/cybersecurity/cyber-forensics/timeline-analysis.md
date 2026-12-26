# Timeline Analysis

> Correlate events without assuming timestamps are perfect.

## In one line

Correlate events without assuming timestamps are perfect.

## Real-life analogy

A sealed evidence envelope and a custody log help show whether a sample changed hands or contents.

## Why it exists

Use Timeline Analysis to make security decisions explicit and reviewable.

## How it works

### 1. Gather events

Collect authorized log extracts with source identifiers.

### 2. Normalize time

Convert timestamps to a common zone and note clock drift.

### 3. Order events

Correlate by time and shared request or account IDs.

### 4. State uncertainty

Separate observed events from inferred explanations.

## Small example

Collect authorized log extracts with source identifiers. Separate observed events from inferred explanations.

## Real project use

Apply this lesson to the course exercise: Create a text file with fictional log entries. Copy it, compute SHA-256 digests for both files and record the results. Change only the copy and compare again.

**Expected result:** The original digest remains the same; the modified copy has a different digest.

## Common mistakes

- Assuming clocks are synchronized can reverse event order.
- Treating an unverified assumption as a confirmed finding.
- Recording a decision without an owner or a way to verify it.

## Interview corner

<details><summary>How should clock drift be handled?</summary>

Record the uncertainty and use other correlation evidence.

</details>

<details><summary>What does Gather events contribute to Timeline Analysis?</summary>

Collect authorized log extracts with source identifiers.

</details>

<details><summary>What does Normalize time contribute to Timeline Analysis?</summary>

Convert timestamps to a common zone and note clock drift.

</details>

## Quick revision

- **Gather events:** Collect authorized log extracts with source identifiers.
- **Normalize time:** Convert timestamps to a common zone and note clock drift.
- **Order events:** Correlate by time and shared request or account IDs.
- **State uncertainty:** Separate observed events from inferred explanations.
- **Watch out:** Assuming clocks are synchronized can reverse event order.

## Further reading

[NIST incident response guidance](https://csrc.nist.gov/pubs/sp/800/61/r3/final)
