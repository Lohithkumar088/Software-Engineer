# API Resource Limits

> Bound the work an API performs per request and caller.

## In one line

Bound the work an API performs per request and caller.

## Real-life analogy

A service desk checks both a visitor's identity and whether they may see the requested record.

## Why it exists

Use API Resource Limits to make security decisions explicit and reviewable.

## How it works

### 1. Set budgets

Define request size, time and page limits.

### 2. Identify callers

Apply fair quotas using authenticated identity where available.

### 3. Enforce limits

Reject excess work with a clear response and retry guidance.

### 4. Observe usage

Monitor saturation and tune limits with real traffic.

## Small example

Define request size, time and page limits. Monitor saturation and tune limits with real traffic.

## Real project use

Apply this lesson to the course exercise: Write a small access matrix for two fictional users and two orders. Include read, update and admin operations. Specify allowed and denied results.

**Expected result:** Each user can access only their own order; admin operations require a separate permission.

## Common mistakes

- A request count limit alone misses expensive individual requests.
- Treating an unverified assumption as a confirmed finding.
- Recording a decision without an owner or a way to verify it.

## Interview corner

<details><summary>Why cap page size?</summary>

It limits database and response work for one request.

</details>

<details><summary>What does Set budgets contribute to API Resource Limits?</summary>

Define request size, time and page limits.

</details>

<details><summary>What does Identify callers contribute to API Resource Limits?</summary>

Apply fair quotas using authenticated identity where available.

</details>

## Quick revision

- **Set budgets:** Define request size, time and page limits.
- **Identify callers:** Apply fair quotas using authenticated identity where available.
- **Enforce limits:** Reject excess work with a clear response and retry guidance.
- **Observe usage:** Monitor saturation and tune limits with real traffic.
- **Watch out:** A request count limit alone misses expensive individual requests.

## Further reading

[OWASP API Security](https://owasp.org/www-project-api-security/)
