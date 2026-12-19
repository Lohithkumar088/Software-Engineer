# Decision trees and random forests

> Understand splits and how ensembles reduce variance.

## In one line

Understand splits and how ensembles reduce variance.

## Real-life analogy

A student practices on exercises and takes an exam on unseen questions.

## Why it exists

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

## How it works

### 1. Split

Choose a feature and threshold that reduce impurity.

### 2. Grow

Repeat splits with limits on depth or leaf size.

### 3. Ensemble

Train many trees on resampled data with random feature subsets.

### 4. Aggregate

Average predictions or vote across trees.

### Deeper explanation

A tree split partitions examples into child groups. Gini impurity for class proportions p is 1 minus the sum of squared proportions. A forest combines many varied trees to reduce sensitivity to one sample.

**Practice check:** A leaf with 3 positive and 1 negative example has Gini impurity 1 - (0.75² + 0.25²) = 0.375.

## Small example

Trace Split → Grow → Ensemble → Aggregate using the scenario below. Identify the input and output of each stage.

## Real project use

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

### Try it

Use the Decision trees and random forests workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: A single deep tree can memorize noise.

## Common mistakes

- A single deep tree can memorize noise.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Grow stage in Decision trees and random forests?</summary>

Repeat splits with limits on depth or leaf size.

</details>

<details><summary>What happens at the Ensemble stage in Decision trees and random forests?</summary>

Train many trees on resampled data with random feature subsets.

</details>

<details><summary>What happens at the Aggregate stage in Decision trees and random forests?</summary>

Average predictions or vote across trees.

</details>

## Quick revision

- **Split:** Choose a feature and threshold that reduce impurity.
- **Grow:** Repeat splits with limits on depth or leaf size.
- **Ensemble:** Train many trees on resampled data with random feature subsets.
- **Aggregate:** Average predictions or vote across trees.
- **Pitfall:** A single deep tree can memorize noise.
