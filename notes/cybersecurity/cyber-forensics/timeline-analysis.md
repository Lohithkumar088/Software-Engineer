# Timeline Analysis

> Correlate events without assuming timestamps are perfect.

## In one line

Correlate events without assuming timestamps are perfect.

## How it works

### 1. Gather events

Collect authorized log extracts with source identifiers.

### 2. Normalize time

Convert timestamps to a common zone and note clock drift.

### 3. Order events

Correlate by time and shared request or account IDs.

### 4. State uncertainty

Separate observed events from inferred explanations.

## Practice check

<details><summary>How should clock drift be handled?</summary>

Record the uncertainty and use other correlation evidence.

</details>

## Common mistakes

- Assuming clocks are synchronized can reverse event order.

## Quick revision

- **Gather events:** Collect authorized log extracts with source identifiers.
- **Normalize time:** Convert timestamps to a common zone and note clock drift.
- **Order events:** Correlate by time and shared request or account IDs.
- **State uncertainty:** Separate observed events from inferred explanations.

## Further reading

[NIST incident response guidance](https://csrc.nist.gov/pubs/sp/800/61/r3/final)
