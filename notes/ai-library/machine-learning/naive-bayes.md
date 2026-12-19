# Naive Bayes

> Classify text using conditional probabilities.

## In one line

Classify text using conditional probabilities.

## How it works

### 1. Count

Estimate class priors and feature likelihoods from training data.

### 2. Smooth

Apply smoothing so unseen features do not force zero probability.

### 3. Score

Combine log likelihoods with the class prior.

### 4. Predict

Choose the class with the highest posterior score.

## Worked scenario

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

For this lesson, trace the scenario through Count → Smooth → Score → Predict. Identify the input and output of each stage.

## Watch out

The conditional independence assumption is often imperfect.

## Try it

Use the Naive Bayes workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: The conditional independence assumption is often imperfect.

## Quick revision

- **Count:** Estimate class priors and feature likelihoods from training data.
- **Smooth:** Apply smoothing so unseen features do not force zero probability.
- **Score:** Combine log likelihoods with the class prior.
- **Predict:** Choose the class with the highest posterior score.
- **Pitfall:** The conditional independence assumption is often imperfect.

## Interview questions

<details><summary>What happens at the Smooth stage in Naive Bayes?</summary>

Apply smoothing so unseen features do not force zero probability.

</details>

<details><summary>What happens at the Score stage in Naive Bayes?</summary>

Combine log likelihoods with the class prior.

</details>

<details><summary>What happens at the Predict stage in Naive Bayes?</summary>

Choose the class with the highest posterior score.

</details>
