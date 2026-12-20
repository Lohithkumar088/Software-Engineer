# Secure Service Capstone

> Design a small service with measurable security controls.

## In one line

Design a small service with measurable security controls.

## How it works

### 1. Model service

Map an order API, identity provider and database.

### 2. Choose controls

Specify ownership checks, secret storage and audit logs.

### 3. Validate design

Write tests for allowed and denied requests and log redaction.

### 4. Review risk

Document remaining risks, owners and follow-up actions.

## Practice check

<details><summary>What is a useful acceptance test?</summary>

A user can read their own order and is denied another user's order.

</details>

## Common mistakes

- A checklist without negative tests can miss access control defects.

## Quick revision

- **Model service:** Map an order API, identity provider and database.
- **Choose controls:** Specify ownership checks, secret storage and audit logs.
- **Validate design:** Write tests for allowed and denied requests and log redaction.
- **Review risk:** Document remaining risks, owners and follow-up actions.

## Further reading

[NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)
