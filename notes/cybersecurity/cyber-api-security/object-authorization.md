# Object Level Authorization

> Check access to every requested resource using server-side policy.

## In one line

Check access to every requested resource using server-side policy.

## How it works

### 1. Authenticate

Verify the caller and establish their identity.

### 2. Load scope

Find the requested record within the caller's allowed tenant.

### 3. Authorize action

Check ownership and permission for the operation.

### 4. Test denial

Confirm another tenant cannot read or change the record.

## Practice check

<details><summary>What should a cross-tenant read return?</summary>

A denial or not-found response according to the API policy, with no data.

</details>

## Common mistakes

- A valid token does not grant access to every object.

## Quick revision

- **Authenticate:** Verify the caller and establish their identity.
- **Load scope:** Find the requested record within the caller's allowed tenant.
- **Authorize action:** Check ownership and permission for the operation.
- **Test denial:** Confirm another tenant cannot read or change the record.

## Further reading

[OWASP API Security](https://owasp.org/www-project-api-security/)
