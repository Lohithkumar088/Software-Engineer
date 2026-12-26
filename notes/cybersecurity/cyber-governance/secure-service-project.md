# Secure Service Capstone

> Design a small service with measurable security controls.

## In one line

Design a small service with measurable security controls.

## Real-life analogy

A building inspection register names each control, its owner and the evidence of the last review.

## Why it exists

Use Secure Service Capstone to make security decisions explicit and reviewable.

## How it works

### 1. Model service

Map an order API, identity provider and database.

### 2. Choose controls

Specify ownership checks, secret storage and audit logs.

### 3. Validate design

Write tests for allowed and denied requests and log redaction.

### 4. Review risk

Document remaining risks, owners and follow-up actions.

## Small example

Map an order API, identity provider and database. Document remaining risks, owners and follow-up actions.

## Real project use

Apply this lesson to the course exercise: For the secure service capstone, record one access review control, its owner, frequency, evidence and next review date. Map it to a relevant CSF outcome.

**Expected result:** The register identifies who performs the review and what evidence demonstrates completion.

## Common mistakes

- A checklist without negative tests can miss access control defects.
- Treating an unverified assumption as a confirmed finding.
- Recording a decision without an owner or a way to verify it.

## Interview corner

<details><summary>What is a useful acceptance test?</summary>

A user can read their own order and is denied another user's order.

</details>

<details><summary>What does Model service contribute to Secure Service Capstone?</summary>

Map an order API, identity provider and database.

</details>

<details><summary>What does Choose controls contribute to Secure Service Capstone?</summary>

Specify ownership checks, secret storage and audit logs.

</details>

## Quick revision

- **Model service:** Map an order API, identity provider and database.
- **Choose controls:** Specify ownership checks, secret storage and audit logs.
- **Validate design:** Write tests for allowed and denied requests and log redaction.
- **Review risk:** Document remaining risks, owners and follow-up actions.
- **Watch out:** A checklist without negative tests can miss access control defects.

## Further reading

[NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)
