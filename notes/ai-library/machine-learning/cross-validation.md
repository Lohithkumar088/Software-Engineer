# Cross validation

> Estimate variation across training splits.

## In one line

Estimate variation across training splits.

## How it works

### 1. Partition

Divide training data into folds appropriate for the data structure.

### 2. Fit

Train on all but one fold and validate on the remaining fold.

### 3. Repeat

Rotate the validation fold and aggregate scores.

### 4. Select

Choose settings before evaluating the final held out test set.

## Worked scenario

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

For this lesson, trace the scenario through Partition → Fit → Repeat → Select. Identify the input and output of each stage.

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

## Watch out

Random folds are unsuitable for many time series tasks.

## Try it

Use the Cross validation workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Random folds are unsuitable for many time series tasks.

## Quick revision

- **Partition:** Divide training data into folds appropriate for the data structure.
- **Fit:** Train on all but one fold and validate on the remaining fold.
- **Repeat:** Rotate the validation fold and aggregate scores.
- **Select:** Choose settings before evaluating the final held out test set.
- **Pitfall:** Random folds are unsuitable for many time series tasks.

## Interview questions

<details><summary>What happens at the Fit stage in Cross validation?</summary>

Train on all but one fold and validate on the remaining fold.

</details>

<details><summary>What happens at the Repeat stage in Cross validation?</summary>

Rotate the validation fold and aggregate scores.

</details>

<details><summary>What happens at the Select stage in Cross validation?</summary>

Choose settings before evaluating the final held out test set.

</details>
