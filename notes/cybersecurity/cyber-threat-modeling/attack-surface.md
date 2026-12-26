# Attack Surface Review

> Review exposed interfaces and reduce unnecessary entry points.

## In one line

Review exposed interfaces and reduce unnecessary entry points.

## Real-life analogy

A checkout floor plan shows where visitors, staff and payment desks exchange information.

## Why it exists

Use Attack Surface Review to make security decisions explicit and reviewable.

## How it works

### 1. Inventory interfaces

List public endpoints, admin consoles and integrations.

### 2. Check exposure

Record who can reach each interface and why.

### 3. Reduce surface

Remove unused routes and restrict administrative access.

### 4. Verify changes

Review deployment configuration and ownership.

## Small example

List public endpoints, admin consoles and integrations. Review deployment configuration and ownership.

## Real project use

Apply this lesson to the course exercise: Draw a browser, checkout API and payment provider. Mark trust boundaries and label the data crossing each. Pick one threat and propose a control.

**Expected result:** The map distinguishes the browser from trusted services and records a test for the chosen control.

## Common mistakes

- Ignoring third-party integrations leaves entry points unreviewed.
- Treating an unverified assumption as a confirmed finding.
- Recording a decision without an owner or a way to verify it.

## Interview corner

<details><summary>What should happen to an unused admin endpoint?</summary>

Remove or disable it and verify it is no longer reachable.

</details>

<details><summary>What does Inventory interfaces contribute to Attack Surface Review?</summary>

List public endpoints, admin consoles and integrations.

</details>

<details><summary>What does Check exposure contribute to Attack Surface Review?</summary>

Record who can reach each interface and why.

</details>

## Quick revision

- **Inventory interfaces:** List public endpoints, admin consoles and integrations.
- **Check exposure:** Record who can reach each interface and why.
- **Reduce surface:** Remove unused routes and restrict administrative access.
- **Verify changes:** Review deployment configuration and ownership.
- **Watch out:** Ignoring third-party integrations leaves entry points unreviewed.

## Further reading

[NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)
