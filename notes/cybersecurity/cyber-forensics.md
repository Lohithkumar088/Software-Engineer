# Digital Forensics Basics

> Preserve and interpret digital evidence with documented handling.

## In one line

Preserve and interpret digital evidence with documented handling.

## How it works

### 1. Evidence Handling

Maintain a record of how evidence is collected and handled.

### 2. Evidence Integrity Checks

Use hashes to detect changes to collected files.

### 3. Timeline Analysis

Correlate events without assuming timestamps are perfect.

### 4. Forensic Reporting

Write a reproducible account of an investigation.

## Practice check

<details><summary>What should you record as you work through this course?</summary>

Record the evidence, decisions and remaining risks for each example.

</details>

## Common mistakes

- Review each lesson's assumptions before applying controls to a real system.

## Quick revision

- **Evidence Handling:** Maintain a record of how evidence is collected and handled.
- **Evidence Integrity Checks:** Use hashes to detect changes to collected files.
- **Timeline Analysis:** Correlate events without assuming timestamps are perfect.
- **Forensic Reporting:** Write a reproducible account of an investigation.

## Hands on lab: Verify a local copy

Create a text file with fictional log entries. Copy it, compute SHA-256 digests for both files and record the results. Change only the copy and compare again.

**Expected result:** The original digest remains the same; the modified copy has a different digest.

## Lessons in this course

- [Evidence Handling](#lesson=cyber-forensics%2Fevidence-handling) — Maintain a record of how evidence is collected and handled.
- [Evidence Integrity Checks](#lesson=cyber-forensics%2Fhash-verification) — Use hashes to detect changes to collected files.
- [Timeline Analysis](#lesson=cyber-forensics%2Ftimeline-analysis) — Correlate events without assuming timestamps are perfect.
- [Forensic Reporting](#lesson=cyber-forensics%2Fforensic-report) — Write a reproducible account of an investigation.

## Related studio lessons

- [Existing security lessons](#lesson=security)
- [AWS IAM](#lesson=aws%2Fiam)
- [Container security](#lesson=docker%2Fsecurity)
- [CI/CD security gates](#lesson=cicd%2Fquality-gates)

## Further reading

[NIST incident response guidance](https://csrc.nist.gov/pubs/sp/800/61/r3/final)
