# Linear regression

> Fit a numeric prediction using a weighted sum of features.

## In one line

Fit a numeric prediction using a weighted sum of features.

## Real-life analogy

A student practices on exercises and takes an exam on unseen questions.

## Why it exists

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

## How it works

### 1. Predict

Combine feature values with coefficients and an intercept.

### 2. Measure

Compute residuals between predictions and observed prices.

### 3. Fit

Choose coefficients that minimize squared residuals.

### 4. Review

Inspect residuals and report held out MAE or RMSE.

### Deeper explanation

For a single feature, prediction is b + w*x. With b=50 and w=2, an input of 80 predicts 210. A true value of 220 gives a residual of 10.

**Practice check:** Calculate predictions for x=60 and x=90 with the same coefficients. They are 170 and 230.

## Small example

Requires scikit-learn. Compare predicted and observed prices.

```python
from sklearn.linear_model import LinearRegression
X = [[50], [75], [100]]
y = [150, 210, 260]
model = LinearRegression().fit(X, y)
print(model.predict([[80]]))
```

## Real project use

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

### Try it

Use the Linear regression workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Outliers can dominate squared error.

## Common mistakes

- Outliers can dominate squared error.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Measure stage in Linear regression?</summary>

Compute residuals between predictions and observed prices.

</details>

<details><summary>What happens at the Fit stage in Linear regression?</summary>

Choose coefficients that minimize squared residuals.

</details>

<details><summary>What happens at the Review stage in Linear regression?</summary>

Inspect residuals and report held out MAE or RMSE.

</details>

## Quick revision

- **Predict:** Combine feature values with coefficients and an intercept.
- **Measure:** Compute residuals between predictions and observed prices.
- **Fit:** Choose coefficients that minimize squared residuals.
- **Review:** Inspect residuals and report held out MAE or RMSE.
- **Pitfall:** Outliers can dominate squared error.
