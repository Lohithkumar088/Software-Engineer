# Safe API Integrations

> Treat responses from external services as untrusted input.

## In one line

Treat responses from external services as untrusted input.

## Real-life analogy

A service desk checks both a visitor's identity and whether they may see the requested record.

## Why it exists

Use Safe API Integrations to make security decisions explicit and reviewable.

## How it works

### 1. Authenticate service

Use approved credentials and verify TLS.

### 2. Validate response

Check schema, size and expected values.

### 3. Bound failures

Set timeouts and controlled retries for safe operations.

### 4. Monitor dependency

Record errors without logging secrets.

## Small example

Use approved credentials and verify TLS. Record errors without logging secrets.

## Real project use

Apply this lesson to the course exercise: Write a small access matrix for two fictional users and two orders. Include read, update and admin operations. Specify allowed and denied results.

**Expected result:** Each user can access only their own order; admin operations require a separate permission.

## Common mistakes

- Trusting upstream data without validation can propagate bad input.
- Treating an unverified assumption as a confirmed finding.
- Recording a decision without an owner or a way to verify it.

## Interview corner

<details><summary>What happens when an upstream service times out?</summary>

Stop within the time budget and use a safe fallback or return an error.

</details>

<details><summary>What does Authenticate service contribute to Safe API Integrations?</summary>

Use approved credentials and verify TLS.

</details>

<details><summary>What does Validate response contribute to Safe API Integrations?</summary>

Check schema, size and expected values.

</details>

## Quick revision

- **Authenticate service:** Use approved credentials and verify TLS.
- **Validate response:** Check schema, size and expected values.
- **Bound failures:** Set timeouts and controlled retries for safe operations.
- **Monitor dependency:** Record errors without logging secrets.
- **Watch out:** Trusting upstream data without validation can propagate bad input.

## Further reading

[OWASP API Security](https://owasp.org/www-project-api-security/)
