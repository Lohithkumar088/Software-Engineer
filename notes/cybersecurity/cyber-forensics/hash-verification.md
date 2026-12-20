# Evidence Integrity Checks

> Use hashes to detect changes to collected files.

## In one line

Use hashes to detect changes to collected files.

## How it works

### 1. Collect file

Record the source and collection time.

### 2. Compute digest

Calculate a SHA-256 digest of the collected file.

### 3. Verify copy

Compare the digest of the copy with the recorded value.

### 4. Document result

Record matches or mismatches and investigate discrepancies.

## Practice check

<details><summary>What does a matching digest support?</summary>

That the compared bytes match, assuming the record is trustworthy.

</details>

## Common mistakes

- A matching hash does not establish who created the file.

## Quick revision

- **Collect file:** Record the source and collection time.
- **Compute digest:** Calculate a SHA-256 digest of the collected file.
- **Verify copy:** Compare the digest of the copy with the recorded value.
- **Document result:** Record matches or mismatches and investigate discrepancies.

## Further reading

[NIST incident response guidance](https://csrc.nist.gov/pubs/sp/800/61/r3/final)
