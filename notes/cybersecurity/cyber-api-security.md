# API Security Engineering

> Extend existing authentication lessons with resource protection and abuse controls.

## In one line

Extend existing authentication lessons with resource protection and abuse controls.

## How it works

### 1. Object Level Authorization

Check access to every requested resource using server-side policy.

### 2. Property Level Authorization

Limit which fields callers can read and write.

### 3. API Resource Limits

Bound the work an API performs per request and caller.

### 4. Safe API Integrations

Treat responses from external services as untrusted input.

## Practice check

<details><summary>What should you record as you work through this course?</summary>

Record the evidence, decisions and remaining risks for each example.

</details>

## Common mistakes

- Review each lesson's assumptions before applying controls to a real system.

## Quick revision

- **Object Level Authorization:** Check access to every requested resource using server-side policy.
- **Property Level Authorization:** Limit which fields callers can read and write.
- **API Resource Limits:** Bound the work an API performs per request and caller.
- **Safe API Integrations:** Treat responses from external services as untrusted input.

## Hands on lab: Review an order API

Write a small access matrix for two fictional users and two orders. Include read, update and admin operations. Specify allowed and denied results.

**Expected result:** Each user can access only their own order; admin operations require a separate permission.

## Lessons in this course

- [Object Level Authorization](#lesson=cyber-api-security%2Fobject-authorization) — Check access to every requested resource using server-side policy.
- [Property Level Authorization](#lesson=cyber-api-security%2Fproperty-authorization) — Limit which fields callers can read and write.
- [API Resource Limits](#lesson=cyber-api-security%2Fapi-resource-limits) — Bound the work an API performs per request and caller.
- [Safe API Integrations](#lesson=cyber-api-security%2Fthird-party-api) — Treat responses from external services as untrusted input.

## Related studio lessons

- [Existing security lessons](#lesson=security)
- [AWS IAM](#lesson=aws%2Fiam)
- [Container security](#lesson=docker%2Fsecurity)
- [CI/CD security gates](#lesson=cicd%2Fquality-gates)

## Further reading

[OWASP API Security](https://owasp.org/www-project-api-security/)
