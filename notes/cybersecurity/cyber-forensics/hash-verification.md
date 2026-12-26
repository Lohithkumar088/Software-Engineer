# Evidence Integrity Checks

> Use hashes to detect changes to collected files.

## In one line

Use hashes to detect changes to collected files.

## Real-life analogy

A sealed evidence envelope and a custody log help show whether a sample changed hands or contents.

## Why it exists

Use Evidence Integrity Checks to make security decisions explicit and reviewable.

## How it works

### 1. Collect file

Record the source and collection time.

### 2. Compute digest

Calculate a SHA-256 digest of the collected file.

### 3. Verify copy

Compare the digest of the copy with the recorded value.

### 4. Document result

Record matches or mismatches and investigate discrepancies.

## Small example

Record the source and collection time. Record matches or mismatches and investigate discrepancies.

## Real project use

Apply this lesson to the course exercise: Create a text file with fictional log entries. Copy it, compute SHA-256 digests for both files and record the results. Change only the copy and compare again.

**Expected result:** The original digest remains the same; the modified copy has a different digest.

## Common mistakes

- A matching hash does not establish who created the file.
- Treating an unverified assumption as a confirmed finding.
- Recording a decision without an owner or a way to verify it.

## Interview corner

<details><summary>What does a matching digest support?</summary>

That the compared bytes match, assuming the record is trustworthy.

</details>

<details><summary>What does Collect file contribute to Evidence Integrity Checks?</summary>

Record the source and collection time.

</details>

<details><summary>What does Compute digest contribute to Evidence Integrity Checks?</summary>

Calculate a SHA-256 digest of the collected file.

</details>

## Quick revision

- **Collect file:** Record the source and collection time.
- **Compute digest:** Calculate a SHA-256 digest of the collected file.
- **Verify copy:** Compare the digest of the copy with the recorded value.
- **Document result:** Record matches or mismatches and investigate discrepancies.
- **Watch out:** A matching hash does not establish who created the file.

## Further reading

[NIST incident response guidance](https://csrc.nist.gov/pubs/sp/800/61/r3/final)
