# Logistic regression

> Estimate class probabilities and choose a decision threshold.

## In one line

Estimate class probabilities and choose a decision threshold.

## Real-life analogy

A student practices on exercises and takes an exam on unseen questions.

## Why it exists

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

## How it works

### 1. Score

Compute a weighted sum of input features.

### 2. Probability

Apply the sigmoid function to map the score to zero through one.

### 3. Train

Fit coefficients with a classification loss such as log loss.

### 4. Decide

Choose a threshold using the cost of false positives and negatives.

### Deeper explanation

The sigmoid is 1 / (1 + exp(-z)). A score of zero maps to 0.5. Moving the threshold lower generally flags more cases, which can increase recall and false positives.

**Practice check:** For 10 actual positives, a model flags 8 and catches 6. Precision is 6/8 and recall is 6/10.

## Small example

Requires scikit-learn. The threshold is a decision choice.

```python
from sklearn.linear_model import LogisticRegression
model = LogisticRegression().fit([[1], [2], [5], [6]], [0, 0, 1, 1])
p = model.predict_proba([[3]])[0, 1]
print(p, int(p >= 0.4))
```

## Real project use

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

### Try it

Use the Logistic regression workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: A default threshold of 0.5 may be unsuitable for rare fraud.

## Common mistakes

- A default threshold of 0.5 may be unsuitable for rare fraud.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Probability stage in Logistic regression?</summary>

Apply the sigmoid function to map the score to zero through one.

</details>

<details><summary>What happens at the Train stage in Logistic regression?</summary>

Fit coefficients with a classification loss such as log loss.

</details>

<details><summary>What happens at the Decide stage in Logistic regression?</summary>

Choose a threshold using the cost of false positives and negatives.

</details>

## Quick revision

- **Score:** Compute a weighted sum of input features.
- **Probability:** Apply the sigmoid function to map the score to zero through one.
- **Train:** Fit coefficients with a classification loss such as log loss.
- **Decide:** Choose a threshold using the cost of false positives and negatives.
- **Pitfall:** A default threshold of 0.5 may be unsuitable for rare fraud.
