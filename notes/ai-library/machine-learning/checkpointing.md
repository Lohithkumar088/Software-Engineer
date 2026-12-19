# Training checkpoints

> Resume a long training run after interruption.

## In one line

Resume a long training run after interruption.

## Real-life analogy

A student practices on exercises and takes an exam on unseen questions.

## Why it exists

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

## How it works

### 1. Save

Record weights, optimizer state, step and relevant random state.

### 2. Store

Write a versioned checkpoint to durable storage.

### 3. Restore

Load compatible state and resume at the recorded step.

### 4. Verify

Compare resumed metrics and retain a known good checkpoint.

## Small example

Trace Save → Store → Restore → Verify using the scenario below. Identify the input and output of each stage.

## Real project use

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

### Try it

Use the Training checkpoints workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Weights alone may not restore the optimizer's progress.

## Common mistakes

- Weights alone may not restore the optimizer's progress.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Store stage in Training checkpoints?</summary>

Write a versioned checkpoint to durable storage.

</details>

<details><summary>What happens at the Restore stage in Training checkpoints?</summary>

Load compatible state and resume at the recorded step.

</details>

<details><summary>What happens at the Verify stage in Training checkpoints?</summary>

Compare resumed metrics and retain a known good checkpoint.

</details>

## Quick revision

- **Save:** Record weights, optimizer state, step and relevant random state.
- **Store:** Write a versioned checkpoint to durable storage.
- **Restore:** Load compatible state and resume at the recorded step.
- **Verify:** Compare resumed metrics and retain a known good checkpoint.
- **Pitfall:** Weights alone may not restore the optimizer's progress.
