# Data preprocessing

> Handle missing values, duplicates and categorical inputs.

## In one line

Handle missing values, duplicates and categorical inputs.

## How it works

### 1. Inspect

Check column types, missingness and duplicate records.

### 2. Clean

Choose an imputation strategy using training data only.

### 3. Encode

Encode categories and scale numeric features when needed.

### 4. Validate

Apply the fitted transformations unchanged to validation data.

## Deeper explanation

Fit imputers, encoders and scalers only on training rows. A pipeline applies the fitted transformations to validation and production data, including a defined policy for unseen categories.

## Practice check

For training values [12, missing, 18], median imputation fills the missing value with 15. Apply 15 to a missing validation value too.

## Worked scenario

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

For this lesson, trace the scenario through Inspect → Clean → Encode → Validate. Identify the input and output of each stage.

## Small example

Requires pandas. Fit the fill value on training rows only.

```python
import pandas as pd
train = pd.Series([12.0, None, 18.0])
valid = pd.Series([None, 21.0])
median = train.median()
print(valid.fillna(median).tolist())
```

## Watch out

Dropping all incomplete rows can bias the dataset.

## Try it

Use the Data preprocessing workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Dropping all incomplete rows can bias the dataset.

## Quick revision

- **Inspect:** Check column types, missingness and duplicate records.
- **Clean:** Choose an imputation strategy using training data only.
- **Encode:** Encode categories and scale numeric features when needed.
- **Validate:** Apply the fitted transformations unchanged to validation data.
- **Pitfall:** Dropping all incomplete rows can bias the dataset.

## Interview questions

<details><summary>What happens at the Clean stage in Data preprocessing?</summary>

Choose an imputation strategy using training data only.

</details>

<details><summary>What happens at the Encode stage in Data preprocessing?</summary>

Encode categories and scale numeric features when needed.

</details>

<details><summary>What happens at the Validate stage in Data preprocessing?</summary>

Apply the fitted transformations unchanged to validation data.

</details>
