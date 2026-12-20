# Safe API Integrations

> Treat responses from external services as untrusted input.

## In one line

Treat responses from external services as untrusted input.

## How it works

### 1. Authenticate service

Use approved credentials and verify TLS.

### 2. Validate response

Check schema, size and expected values.

### 3. Bound failures

Set timeouts and controlled retries for safe operations.

### 4. Monitor dependency

Record errors without logging secrets.

## Practice check

<details><summary>What happens when an upstream service times out?</summary>

Stop within the time budget and use a safe fallback or return an error.

</details>

## Common mistakes

- Trusting upstream data without validation can propagate bad input.

## Quick revision

- **Authenticate service:** Use approved credentials and verify TLS.
- **Validate response:** Check schema, size and expected values.
- **Bound failures:** Set timeouts and controlled retries for safe operations.
- **Monitor dependency:** Record errors without logging secrets.

## Further reading

[OWASP API Security](https://owasp.org/www-project-api-security/)
