# Classification metrics

> Read a confusion matrix and select a decision metric.

## In one line

Read a confusion matrix and select a decision metric.

## How it works

### 1. Count

Count true positives, false positives, true negatives and false negatives.

### 2. Precision

Divide true positives by all predicted positives.

### 3. Recall

Divide true positives by all actual positives.

### 4. Compare

Use precision, recall and threshold curves to reflect error costs.

## Deeper explanation

Precision is TP/(TP+FP), recall is TP/(TP+FN), and F1 is their harmonic mean. Define how zero denominators are handled and inspect the confusion matrix alongside the summary.

## Practice check

With TP=6, FP=2 and FN=4, precision is 0.75, recall is 0.60 and F1 is about 0.67.

## Worked scenario

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

For this lesson, trace the scenario through Count → Precision → Recall → Compare. Identify the input and output of each stage.

## Small example

Requires scikit-learn. Compare precision and recall.

```python
from sklearn.metrics import confusion_matrix, precision_score, recall_score
y = [1, 0, 1, 0, 0]
pred = [1, 1, 0, 0, 0]
print(confusion_matrix(y, pred))
print(precision_score(y, pred), recall_score(y, pred))
```

## Watch out

ROC AUC can obscure practical precision on rare events.

## Try it

Use the Classification metrics workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: ROC AUC can obscure practical precision on rare events.

## Quick revision

- **Count:** Count true positives, false positives, true negatives and false negatives.
- **Precision:** Divide true positives by all predicted positives.
- **Recall:** Divide true positives by all actual positives.
- **Compare:** Use precision, recall and threshold curves to reflect error costs.
- **Pitfall:** ROC AUC can obscure practical precision on rare events.

## Interview questions

<details><summary>What happens at the Precision stage in Classification metrics?</summary>

Divide true positives by all predicted positives.

</details>

<details><summary>What happens at the Recall stage in Classification metrics?</summary>

Divide true positives by all actual positives.

</details>

<details><summary>What happens at the Compare stage in Classification metrics?</summary>

Use precision, recall and threshold curves to reflect error costs.

</details>
