# Property Level Authorization

> Limit which fields callers can read and write.

## In one line

Limit which fields callers can read and write.

## How it works

### 1. Define schemas

Separate public response fields from internal properties.

### 2. Allowlist input

Accept only fields the operation permits.

### 3. Filter output

Return only fields the caller may see.

### 4. Test boundaries

Verify a normal user cannot set an administrative flag.

## Practice check

<details><summary>Should a profile update accept a role field by default?</summary>

No. Role changes need a separately authorized operation.

</details>

## Common mistakes

- Binding arbitrary request fields to a database model can expose privileged fields.

## Quick revision

- **Define schemas:** Separate public response fields from internal properties.
- **Allowlist input:** Accept only fields the operation permits.
- **Filter output:** Return only fields the caller may see.
- **Test boundaries:** Verify a normal user cannot set an administrative flag.

## Further reading

[OWASP API Security](https://owasp.org/www-project-api-security/)
