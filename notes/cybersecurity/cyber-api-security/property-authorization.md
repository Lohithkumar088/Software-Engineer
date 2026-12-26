# Property Level Authorization

> Limit which fields callers can read and write.

## In one line

Limit which fields callers can read and write.

## Real-life analogy

A service desk checks both a visitor's identity and whether they may see the requested record.

## Why it exists

Use Property Level Authorization to make security decisions explicit and reviewable.

## How it works

### 1. Define schemas

Separate public response fields from internal properties.

### 2. Allowlist input

Accept only fields the operation permits.

### 3. Filter output

Return only fields the caller may see.

### 4. Test boundaries

Verify a normal user cannot set an administrative flag.

## Small example

Separate public response fields from internal properties. Verify a normal user cannot set an administrative flag.

## Real project use

Apply this lesson to the course exercise: Write a small access matrix for two fictional users and two orders. Include read, update and admin operations. Specify allowed and denied results.

**Expected result:** Each user can access only their own order; admin operations require a separate permission.

## Common mistakes

- Binding arbitrary request fields to a database model can expose privileged fields.
- Treating an unverified assumption as a confirmed finding.
- Recording a decision without an owner or a way to verify it.

## Interview corner

<details><summary>Should a profile update accept a role field by default?</summary>

No. Role changes need a separately authorized operation.

</details>

<details><summary>What does Define schemas contribute to Property Level Authorization?</summary>

Separate public response fields from internal properties.

</details>

<details><summary>What does Allowlist input contribute to Property Level Authorization?</summary>

Accept only fields the operation permits.

</details>

## Quick revision

- **Define schemas:** Separate public response fields from internal properties.
- **Allowlist input:** Accept only fields the operation permits.
- **Filter output:** Return only fields the caller may see.
- **Test boundaries:** Verify a normal user cannot set an administrative flag.
- **Watch out:** Binding arbitrary request fields to a database model can expose privileged fields.

## Further reading

[OWASP API Security](https://owasp.org/www-project-api-security/)
