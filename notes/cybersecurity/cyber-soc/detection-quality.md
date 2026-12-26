# Detection Quality

> Improve detection rules using labeled examples.

## In one line

Improve detection rules using labeled examples.

## Real-life analogy

A control room compares several alarms and their context before dispatching a response.

## Why it exists

Use Detection Quality to make security decisions explicit and reviewable.

## How it works

### 1. Define behavior

Describe the event pattern and expected response.

### 2. Build rule

Use reliable fields and a bounded time window.

### 3. Evaluate

Compare alerts against labeled benign and suspicious examples.

### 4. Tune safely

Review false positives and missed cases after changes.

## Small example

Describe the event pattern and expected response. Review false positives and missed cases after changes.

## Real project use

Apply this lesson to the course exercise: Use three fictional sign-in events: two failed attempts followed by a success from a new device. List the context you would request before escalating.

**Expected result:** The assessment records the time window and asks for device and account context before drawing conclusions.

## Common mistakes

- Reducing alerts alone can hide missed incidents.
- Treating an unverified assumption as a confirmed finding.
- Recording a decision without an owner or a way to verify it.

## Interview corner

<details><summary>What is a false positive?</summary>

A benign event incorrectly flagged as suspicious.

</details>

<details><summary>What does Define behavior contribute to Detection Quality?</summary>

Describe the event pattern and expected response.

</details>

<details><summary>What does Build rule contribute to Detection Quality?</summary>

Use reliable fields and a bounded time window.

</details>

## Quick revision

- **Define behavior:** Describe the event pattern and expected response.
- **Build rule:** Use reliable fields and a bounded time window.
- **Evaluate:** Compare alerts against labeled benign and suspicious examples.
- **Tune safely:** Review false positives and missed cases after changes.
- **Watch out:** Reducing alerts alone can hide missed incidents.

## Further reading

[NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)
