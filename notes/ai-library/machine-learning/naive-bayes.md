# Naive Bayes

> Classify text using conditional probabilities.

## In one line

Classify text using conditional probabilities.

## Real-life analogy

A student practices on exercises and takes an exam on unseen questions.

## Why it exists

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

## How it works

### 1. Count

Estimate class priors and feature likelihoods from training data.

### 2. Smooth

Apply smoothing so unseen features do not force zero probability.

### 3. Score

Combine log likelihoods with the class prior.

### 4. Predict

Choose the class with the highest posterior score.

## Small example

Trace Count → Smooth → Score → Predict using the scenario below. Identify the input and output of each stage.

## Real project use

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

### Try it

Use the Naive Bayes workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: The conditional independence assumption is often imperfect.

## Common mistakes

- The conditional independence assumption is often imperfect.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Smooth stage in Naive Bayes?</summary>

Apply smoothing so unseen features do not force zero probability.

</details>

<details><summary>What happens at the Score stage in Naive Bayes?</summary>

Combine log likelihoods with the class prior.

</details>

<details><summary>What happens at the Predict stage in Naive Bayes?</summary>

Choose the class with the highest posterior score.

</details>

## Quick revision

- **Count:** Estimate class priors and feature likelihoods from training data.
- **Smooth:** Apply smoothing so unseen features do not force zero probability.
- **Score:** Combine log likelihoods with the class prior.
- **Predict:** Choose the class with the highest posterior score.
- **Pitfall:** The conditional independence assumption is often imperfect.
