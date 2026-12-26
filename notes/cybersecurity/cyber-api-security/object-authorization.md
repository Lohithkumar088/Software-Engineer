# Object Level Authorization

> Check access to every requested resource using server-side policy.

## In one line

Check access to every requested resource using server-side policy.

## Real-life analogy

A service desk checks both a visitor's identity and whether they may see the requested record.

## Why it exists

Use Object Level Authorization to make security decisions explicit and reviewable.

## How it works

### 1. Authenticate

Verify the caller and establish their identity.

### 2. Load scope

Find the requested record within the caller's allowed tenant.

### 3. Authorize action

Check ownership and permission for the operation.

### 4. Test denial

Confirm another tenant cannot read or change the record.

## Small example

Verify the caller and establish their identity. Confirm another tenant cannot read or change the record.

## Real project use

Apply this lesson to the course exercise: Write a small access matrix for two fictional users and two orders. Include read, update and admin operations. Specify allowed and denied results.

**Expected result:** Each user can access only their own order; admin operations require a separate permission.

## Common mistakes

- A valid token does not grant access to every object.
- Treating an unverified assumption as a confirmed finding.
- Recording a decision without an owner or a way to verify it.

## Interview corner

<details><summary>What should a cross-tenant read return?</summary>

A denial or not-found response according to the API policy, with no data.

</details>

<details><summary>What does Authenticate contribute to Object Level Authorization?</summary>

Verify the caller and establish their identity.

</details>

<details><summary>What does Load scope contribute to Object Level Authorization?</summary>

Find the requested record within the caller's allowed tenant.

</details>

## Quick revision

- **Authenticate:** Verify the caller and establish their identity.
- **Load scope:** Find the requested record within the caller's allowed tenant.
- **Authorize action:** Check ownership and permission for the operation.
- **Test denial:** Confirm another tenant cannot read or change the record.
- **Watch out:** A valid token does not grant access to every object.

## Further reading

[OWASP API Security](https://owasp.org/www-project-api-security/)
