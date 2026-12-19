# Feature engineering

> Construct useful signals without leaking future information.

## In one line

Construct useful signals without leaking future information.

## How it works

### 1. Define

Identify what information is available at prediction time.

### 2. Construct

Derive features such as prior purchase count over 30 days.

### 3. Transform

Encode categories and scale or transform skewed variables.

### 4. Select

Compare feature sets on validation data.

## Worked scenario

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

For this lesson, trace the scenario through Define → Construct → Transform → Select. Identify the input and output of each stage.

## Watch out

A feature calculated after the outcome is target leakage.

## Try it

Use the Feature engineering workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: A feature calculated after the outcome is target leakage.

## Quick revision

- **Define:** Identify what information is available at prediction time.
- **Construct:** Derive features such as prior purchase count over 30 days.
- **Transform:** Encode categories and scale or transform skewed variables.
- **Select:** Compare feature sets on validation data.
- **Pitfall:** A feature calculated after the outcome is target leakage.

## Interview questions

<details><summary>What happens at the Construct stage in Feature engineering?</summary>

Derive features such as prior purchase count over 30 days.

</details>

<details><summary>What happens at the Transform stage in Feature engineering?</summary>

Encode categories and scale or transform skewed variables.

</details>

<details><summary>What happens at the Select stage in Feature engineering?</summary>

Compare feature sets on validation data.

</details>
