# The CIA Triad

> Balance confidentiality, integrity and availability for a service.

## In one line

Balance confidentiality, integrity and availability for a service.

## Real-life analogy

A building inventory helps you decide which rooms need locks and which doors must remain open for emergencies.

## Why it exists

Use The CIA Triad to make security decisions explicit and reviewable.

## How it works

### 1. Classify data

Identify sensitive records and who needs them.

### 2. Protect access

Use least privilege and encryption for confidential records.

### 3. Verify integrity

Use authenticated changes and integrity checks.

### 4. Plan availability

Test restoration from backups and monitor uptime.

## Small example

Identify sensitive records and who needs them. Test restoration from backups and monitor uptime.

## Real project use

Apply this lesson to the course exercise: For a fictional orders service, list the database, API and backups. Assign each an owner and one confidentiality, integrity or availability concern.

**Expected result:** A useful worksheet names an asset, a plausible threat, its impact and a control owner.

## Common mistakes

- Treating encryption as a backup leaves availability unaddressed.
- Treating an unverified assumption as a confirmed finding.
- Recording a decision without an owner or a way to verify it.

## Interview corner

<details><summary>Which goal does a restore test support?</summary>

Availability: it checks that data can be recovered.

</details>

<details><summary>What does Classify data contribute to The CIA Triad?</summary>

Identify sensitive records and who needs them.

</details>

<details><summary>What does Protect access contribute to The CIA Triad?</summary>

Use least privilege and encryption for confidential records.

</details>

## Quick revision

- **Classify data:** Identify sensitive records and who needs them.
- **Protect access:** Use least privilege and encryption for confidential records.
- **Verify integrity:** Use authenticated changes and integrity checks.
- **Plan availability:** Test restoration from backups and monitor uptime.
- **Watch out:** Treating encryption as a backup leaves availability unaddressed.

## Further reading

[NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)
