# Cross validation

> Estimate variation across training splits.

## In one line

Estimate variation across training splits.

## Real-life analogy

A student practices on exercises and takes an exam on unseen questions.

## Why it exists

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

## How it works

### 1. Partition

Divide training data into folds appropriate for the data structure.

### 2. Fit

Train on all but one fold and validate on the remaining fold.

### 3. Repeat

Rotate the validation fold and aggregate scores.

### 4. Select

Choose settings before evaluating the final held out test set.

## Small example

Requires scikit-learn. A pipeline fits scaling separately inside each fold.

```python
from sklearn.datasets import load_iris
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
from sklearn.model_selection import cross_val_score
X, y = load_iris(return_X_y=True)
print(cross_val_score(make_pipeline(StandardScaler(), SVC()), X, y, cv=5))
```

## Real project use

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

### Try it

Use the Cross validation workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Random folds are unsuitable for many time series tasks.

## Common mistakes

- Random folds are unsuitable for many time series tasks.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Fit stage in Cross validation?</summary>

Train on all but one fold and validate on the remaining fold.

</details>

<details><summary>What happens at the Repeat stage in Cross validation?</summary>

Rotate the validation fold and aggregate scores.

</details>

<details><summary>What happens at the Select stage in Cross validation?</summary>

Choose settings before evaluating the final held out test set.

</details>

## Quick revision

- **Partition:** Divide training data into folds appropriate for the data structure.
- **Fit:** Train on all but one fold and validate on the remaining fold.
- **Repeat:** Rotate the validation fold and aggregate scores.
- **Select:** Choose settings before evaluating the final held out test set.
- **Pitfall:** Random folds are unsuitable for many time series tasks.
