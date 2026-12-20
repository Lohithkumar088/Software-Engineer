# Threat Modeling

> Find design risks early and track practical mitigations.

## In one line

Find design risks early and track practical mitigations.

## How it works

### 1. Data Flow Diagrams

Map trust boundaries around a small application.

### 2. STRIDE Analysis

Use STRIDE to ask structured questions about a design.

### 3. Attack Surface Review

Review exposed interfaces and reduce unnecessary entry points.

### 4. Mitigation Review

Turn threat findings into verifiable engineering work.

## Practice check

<details><summary>What should you record as you work through this course?</summary>

Record the evidence, decisions and remaining risks for each example.

</details>

## Common mistakes

- Review each lesson's assumptions before applying controls to a real system.

## Quick revision

- **Data Flow Diagrams:** Map trust boundaries around a small application.
- **STRIDE Analysis:** Use STRIDE to ask structured questions about a design.
- **Attack Surface Review:** Review exposed interfaces and reduce unnecessary entry points.
- **Mitigation Review:** Turn threat findings into verifiable engineering work.

## Hands on lab: Model a checkout

Draw a browser, checkout API and payment provider. Mark trust boundaries and label the data crossing each. Pick one threat and propose a control.

**Expected result:** The map distinguishes the browser from trusted services and records a test for the chosen control.

## Lessons in this course

- [Data Flow Diagrams](#lesson=cyber-threat-modeling%2Fdata-flows) — Map trust boundaries around a small application.
- [STRIDE Analysis](#lesson=cyber-threat-modeling%2Fstride) — Use STRIDE to ask structured questions about a design.
- [Attack Surface Review](#lesson=cyber-threat-modeling%2Fattack-surface) — Review exposed interfaces and reduce unnecessary entry points.
- [Mitigation Review](#lesson=cyber-threat-modeling%2Fmitigation-review) — Turn threat findings into verifiable engineering work.

## Related studio lessons

- [Existing security lessons](#lesson=security)
- [AWS IAM](#lesson=aws%2Fiam)
- [Container security](#lesson=docker%2Fsecurity)
- [CI/CD security gates](#lesson=cicd%2Fquality-gates)

## Further reading

[NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)
