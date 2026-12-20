# API Resource Limits

> Bound the work an API performs per request and caller.

## In one line

Bound the work an API performs per request and caller.

## How it works

### 1. Set budgets

Define request size, time and page limits.

### 2. Identify callers

Apply fair quotas using authenticated identity where available.

### 3. Enforce limits

Reject excess work with a clear response and retry guidance.

### 4. Observe usage

Monitor saturation and tune limits with real traffic.

## Practice check

<details><summary>Why cap page size?</summary>

It limits database and response work for one request.

</details>

## Common mistakes

- A request count limit alone misses expensive individual requests.

## Quick revision

- **Set budgets:** Define request size, time and page limits.
- **Identify callers:** Apply fair quotas using authenticated identity where available.
- **Enforce limits:** Reject excess work with a clear response and retry guidance.
- **Observe usage:** Monitor saturation and tune limits with real traffic.

## Further reading

[OWASP API Security](https://owasp.org/www-project-api-security/)
