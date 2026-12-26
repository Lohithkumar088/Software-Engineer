# Security Telemetry

> Collect useful logs while protecting sensitive data.

## In one line

Collect useful logs while protecting sensitive data.

## Real-life analogy

A control room compares several alarms and their context before dispatching a response.

## Why it exists

Use Security Telemetry to make security decisions explicit and reviewable.

## How it works

### 1. Choose sources

Identify identity, application and network event sources.

### 2. Normalize fields

Record timestamps, actor IDs, actions and outcomes.

### 3. Protect logs

Restrict access and avoid recording passwords or tokens.

### 4. Check coverage

Generate an approved test event and confirm ingestion.

## Small example

Identify identity, application and network event sources. Generate an approved test event and confirm ingestion.

## Real project use

Apply this lesson to the course exercise: Use three fictional sign-in events: two failed attempts followed by a success from a new device. List the context you would request before escalating.

**Expected result:** The assessment records the time window and asks for device and account context before drawing conclusions.

## Common mistakes

- Logging everything can expose secrets and increase noise.
- Treating an unverified assumption as a confirmed finding.
- Recording a decision without an owner or a way to verify it.

## Interview corner

<details><summary>Which fields help correlate events?</summary>

A timestamp, source, actor and request or correlation ID.

</details>

<details><summary>What does Choose sources contribute to Security Telemetry?</summary>

Identify identity, application and network event sources.

</details>

<details><summary>What does Normalize fields contribute to Security Telemetry?</summary>

Record timestamps, actor IDs, actions and outcomes.

</details>

## Quick revision

- **Choose sources:** Identify identity, application and network event sources.
- **Normalize fields:** Record timestamps, actor IDs, actions and outcomes.
- **Protect logs:** Restrict access and avoid recording passwords or tokens.
- **Check coverage:** Generate an approved test event and confirm ingestion.
- **Watch out:** Logging everything can expose secrets and increase noise.

## Further reading

[NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)
