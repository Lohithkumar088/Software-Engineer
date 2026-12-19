# Feature engineering

> Construct useful signals without leaking future information.

## In one line

Construct useful signals without leaking future information.

## Real-life analogy

A student practices on exercises and takes an exam on unseen questions.

## Why it exists

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

## How it works

### 1. Define

Identify what information is available at prediction time.

### 2. Construct

Derive features such as prior purchase count over 30 days.

### 3. Transform

Encode categories and scale or transform skewed variables.

### 4. Select

Compare feature sets on validation data.

## Small example

Trace Define → Construct → Transform → Select using the scenario below. Identify the input and output of each stage.

## Real project use

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

### Try it

Use the Feature engineering workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: A feature calculated after the outcome is target leakage.

## Common mistakes

- A feature calculated after the outcome is target leakage.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Construct stage in Feature engineering?</summary>

Derive features such as prior purchase count over 30 days.

</details>

<details><summary>What happens at the Transform stage in Feature engineering?</summary>

Encode categories and scale or transform skewed variables.

</details>

<details><summary>What happens at the Select stage in Feature engineering?</summary>

Compare feature sets on validation data.

</details>

## Quick revision

- **Define:** Identify what information is available at prediction time.
- **Construct:** Derive features such as prior purchase count over 30 days.
- **Transform:** Encode categories and scale or transform skewed variables.
- **Select:** Compare feature sets on validation data.
- **Pitfall:** A feature calculated after the outcome is target leakage.
