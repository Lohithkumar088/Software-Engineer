# Attack Surface Review

> Review exposed interfaces and reduce unnecessary entry points.

## In one line

Review exposed interfaces and reduce unnecessary entry points.

## How it works

### 1. Inventory interfaces

List public endpoints, admin consoles and integrations.

### 2. Check exposure

Record who can reach each interface and why.

### 3. Reduce surface

Remove unused routes and restrict administrative access.

### 4. Verify changes

Review deployment configuration and ownership.

## Practice check

<details><summary>What should happen to an unused admin endpoint?</summary>

Remove or disable it and verify it is no longer reachable.

</details>

## Common mistakes

- Ignoring third-party integrations leaves entry points unreviewed.

## Quick revision

- **Inventory interfaces:** List public endpoints, admin consoles and integrations.
- **Check exposure:** Record who can reach each interface and why.
- **Reduce surface:** Remove unused routes and restrict administrative access.
- **Verify changes:** Review deployment configuration and ownership.

## Further reading

[NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)
