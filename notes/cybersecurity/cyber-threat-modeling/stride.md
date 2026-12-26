# STRIDE Analysis

> Use STRIDE to ask structured questions about a design.

## In one line

Use STRIDE to ask structured questions about a design.

## Real-life analogy

A checkout floor plan shows where visitors, staff and payment desks exchange information.

## Why it exists

Use STRIDE Analysis to make security decisions explicit and reviewable.

## How it works

### 1. Pick a flow

Choose the login request and its trust boundary.

### 2. Ask identity questions

Consider spoofing and tampering.

### 3. Review impact

Consider repudiation, disclosure, denial of service and elevation of privilege.

### 4. Track controls

Assign mitigations and owners to relevant threats.

## Small example

Choose the login request and its trust boundary. Assign mitigations and owners to relevant threats.

## Real project use

Apply this lesson to the course exercise: Draw a browser, checkout API and payment provider. Mark trust boundaries and label the data crossing each. Pick one threat and propose a control.

**Expected result:** The map distinguishes the browser from trusted services and records a test for the chosen control.

## Common mistakes

- Checking every category mechanically can obscure the highest risks.
- Treating an unverified assumption as a confirmed finding.
- Recording a decision without an owner or a way to verify it.

## Interview corner

<details><summary>Which category covers altered messages?</summary>

Tampering; integrity protection can help detect changes.

</details>

<details><summary>What does Pick a flow contribute to STRIDE Analysis?</summary>

Choose the login request and its trust boundary.

</details>

<details><summary>What does Ask identity questions contribute to STRIDE Analysis?</summary>

Consider spoofing and tampering.

</details>

## Quick revision

- **Pick a flow:** Choose the login request and its trust boundary.
- **Ask identity questions:** Consider spoofing and tampering.
- **Review impact:** Consider repudiation, disclosure, denial of service and elevation of privilege.
- **Track controls:** Assign mitigations and owners to relevant threats.
- **Watch out:** Checking every category mechanically can obscure the highest risks.

## Further reading

[NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)
