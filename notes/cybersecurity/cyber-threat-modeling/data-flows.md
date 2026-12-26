# Data Flow Diagrams

> Map trust boundaries around a small application.

## In one line

Map trust boundaries around a small application.

## Real-life analogy

A checkout floor plan shows where visitors, staff and payment desks exchange information.

## Why it exists

Use Data Flow Diagrams to make security decisions explicit and reviewable.

## How it works

### 1. List actors

Identify users, services and data stores.

### 2. Draw flows

Show where requests and sensitive data travel.

### 3. Mark boundaries

Highlight transitions between different trust zones.

### 4. Review assumptions

Check the map with service owners.

## Small example

Identify users, services and data stores. Check the map with service owners.

## Real project use

Apply this lesson to the course exercise: Draw a browser, checkout API and payment provider. Mark trust boundaries and label the data crossing each. Pick one threat and propose a control.

**Expected result:** The map distinguishes the browser from trusted services and records a test for the chosen control.

## Common mistakes

- A diagram without data labels hides sensitive flows.
- Treating an unverified assumption as a confirmed finding.
- Recording a decision without an owner or a way to verify it.

## Interview corner

<details><summary>Where is a trust boundary?</summary>

Where data crosses between zones with different trust assumptions.

</details>

<details><summary>What does List actors contribute to Data Flow Diagrams?</summary>

Identify users, services and data stores.

</details>

<details><summary>What does Draw flows contribute to Data Flow Diagrams?</summary>

Show where requests and sensitive data travel.

</details>

## Quick revision

- **List actors:** Identify users, services and data stores.
- **Draw flows:** Show where requests and sensitive data travel.
- **Mark boundaries:** Highlight transitions between different trust zones.
- **Review assumptions:** Check the map with service owners.
- **Watch out:** A diagram without data labels hides sensitive flows.

## Further reading

[NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)
