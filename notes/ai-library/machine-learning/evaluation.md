# Model evaluation

> Choose metrics and validation splits for the actual task.

## In one line

Choose metrics and validation splits for the actual task.

## How it works

### 1. Split

Choose random, grouped or time ordered splits to match deployment.

### 2. Predict

Generate predictions on data not used to fit the model.

### 3. Measure

Use precision and recall for classification or MAE for regression.

### 4. Decide

Inspect error slices and tune on validation data before final testing.

## Deeper explanation

MAE averages absolute errors in the target's units. RMSE takes the square root of mean squared error and penalizes large misses more strongly. R² compares squared error with predicting the mean, and can be negative on held out data.

## Practice check

For errors of 1 and 3, MAE is 2 and RMSE is the square root of 5.

## Worked scenario

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

For this lesson, trace the scenario through Split → Predict → Measure → Decide. Identify the input and output of each stage.

## Watch out

Accuracy can be misleading on imbalanced data.

## Try it

Use the Model evaluation workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Accuracy can be misleading on imbalanced data.

## Quick revision

- **Split:** Choose random, grouped or time ordered splits to match deployment.
- **Predict:** Generate predictions on data not used to fit the model.
- **Measure:** Use precision and recall for classification or MAE for regression.
- **Decide:** Inspect error slices and tune on validation data before final testing.
- **Pitfall:** Accuracy can be misleading on imbalanced data.

## Interview questions

<details><summary>What happens at the Predict stage in Model evaluation?</summary>

Generate predictions on data not used to fit the model.

</details>

<details><summary>What happens at the Measure stage in Model evaluation?</summary>

Use precision and recall for classification or MAE for regression.

</details>

<details><summary>What happens at the Decide stage in Model evaluation?</summary>

Inspect error slices and tune on validation data before final testing.

</details>
