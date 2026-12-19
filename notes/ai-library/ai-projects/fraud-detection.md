# Credit card fraud detection

> Build a model for a rare event while controlling false alerts.

## In one line

Build a model for a rare event while controlling false alerts.

## Real-life analogy

A pilot project checks a small measurable outcome before a larger rollout.

## Why it exists

Build a small prototype with a fixed evaluation set. Record the baseline, the candidate result and at least one failure case before deciding what to improve.

## How it works

### 1. Prepare

Split transactions chronologically and inspect class imbalance.

### 2. Train

Fit a simple classifier using only available transaction features.

### 3. Tune

Choose a threshold on validation data using review capacity.

### 4. Evaluate

Report precision, recall and cost on the held out period.

## Small example

Requires scikit-learn. This toy example illustrates metric selection, not a production fraud model.

```python
from sklearn.metrics import precision_score, recall_score
actual = [0, 0, 1, 0, 1, 0]
alerts = [0, 1, 1, 0, 0, 0]
print('precision', precision_score(actual, alerts))
print('recall', recall_score(actual, alerts))
```

## Real project use

Build a small prototype with a fixed evaluation set. Record the baseline, the candidate result and at least one failure case before deciding what to improve.

### Try it

Use the Credit card fraud detection workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Random splits can leak future transaction patterns.

## Common mistakes

- Random splits can leak future transaction patterns.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Train stage in Credit card fraud detection?</summary>

Fit a simple classifier using only available transaction features.

</details>

<details><summary>What happens at the Tune stage in Credit card fraud detection?</summary>

Choose a threshold on validation data using review capacity.

</details>

<details><summary>What happens at the Evaluate stage in Credit card fraud detection?</summary>

Report precision, recall and cost on the held out period.

</details>

## Quick revision

- **Prepare:** Split transactions chronologically and inspect class imbalance.
- **Train:** Fit a simple classifier using only available transaction features.
- **Tune:** Choose a threshold on validation data using review capacity.
- **Evaluate:** Report precision, recall and cost on the held out period.
- **Pitfall:** Random splits can leak future transaction patterns.
