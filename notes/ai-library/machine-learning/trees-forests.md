# Decision trees and random forests

> Understand splits and how ensembles reduce variance.

## In one line

Understand splits and how ensembles reduce variance.

## How it works

### 1. Split

Choose a feature and threshold that reduce impurity.

### 2. Grow

Repeat splits with limits on depth or leaf size.

### 3. Ensemble

Train many trees on resampled data with random feature subsets.

### 4. Aggregate

Average predictions or vote across trees.

## Deeper explanation

A tree split partitions examples into child groups. Gini impurity for class proportions p is 1 minus the sum of squared proportions. A forest combines many varied trees to reduce sensitivity to one sample.

## Practice check

A leaf with 3 positive and 1 negative example has Gini impurity 1 - (0.75² + 0.25²) = 0.375.

## Worked scenario

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

For this lesson, trace the scenario through Split → Grow → Ensemble → Aggregate. Identify the input and output of each stage.

## Watch out

A single deep tree can memorize noise.

## Try it

Use the Decision trees and random forests workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: A single deep tree can memorize noise.

## Quick revision

- **Split:** Choose a feature and threshold that reduce impurity.
- **Grow:** Repeat splits with limits on depth or leaf size.
- **Ensemble:** Train many trees on resampled data with random feature subsets.
- **Aggregate:** Average predictions or vote across trees.
- **Pitfall:** A single deep tree can memorize noise.

## Interview questions

<details><summary>What happens at the Grow stage in Decision trees and random forests?</summary>

Repeat splits with limits on depth or leaf size.

</details>

<details><summary>What happens at the Ensemble stage in Decision trees and random forests?</summary>

Train many trees on resampled data with random feature subsets.

</details>

<details><summary>What happens at the Aggregate stage in Decision trees and random forests?</summary>

Average predictions or vote across trees.

</details>
