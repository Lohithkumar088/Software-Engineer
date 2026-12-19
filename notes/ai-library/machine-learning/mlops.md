# ML deployment and monitoring

> Version models and monitor drift after release.

## In one line

Version models and monitor drift after release.

## How it works

### 1. Version

Record data, code, parameters and the trained artifact.

### 2. Deploy

Package preprocessing and inference behind a stable API.

### 3. Monitor

Track input distributions, latency and delayed quality labels.

### 4. Respond

Investigate drift and roll back or retrain after validation.

## Worked scenario

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

For this lesson, trace the scenario through Version → Deploy → Monitor → Respond. Identify the input and output of each stage.

## Watch out

Input drift alone does not prove accuracy has fallen.

## Try it

Use the ML deployment and monitoring workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Input drift alone does not prove accuracy has fallen.

## Quick revision

- **Version:** Record data, code, parameters and the trained artifact.
- **Deploy:** Package preprocessing and inference behind a stable API.
- **Monitor:** Track input distributions, latency and delayed quality labels.
- **Respond:** Investigate drift and roll back or retrain after validation.
- **Pitfall:** Input drift alone does not prove accuracy has fallen.

## Interview questions

<details><summary>What happens at the Deploy stage in ML deployment and monitoring?</summary>

Package preprocessing and inference behind a stable API.

</details>

<details><summary>What happens at the Monitor stage in ML deployment and monitoring?</summary>

Track input distributions, latency and delayed quality labels.

</details>

<details><summary>What happens at the Respond stage in ML deployment and monitoring?</summary>

Investigate drift and roll back or retrain after validation.

</details>
