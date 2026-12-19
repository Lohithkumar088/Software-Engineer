# Price prediction

> Build a reproducible regression baseline.

## In one line

Build a reproducible regression baseline.

## How it works

### 1. Prepare

Define the target and remove fields unavailable at prediction time.

### 2. Fit

Train a median baseline and a regression pipeline.

### 3. Compare

Measure MAE on validation data and inspect residuals.

### 4. Report

Evaluate on held out examples and document limitations.

## Worked scenario

Build a small prototype with a fixed evaluation set. Record the baseline, the candidate result and at least one failure case before deciding what to improve.

For this lesson, trace the scenario through Prepare → Fit → Compare → Report. Identify the input and output of each stage.

## Watch out

Listing price may differ from the final sale price.

## Try it

Use the Price prediction workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Listing price may differ from the final sale price.

## Quick revision

- **Prepare:** Define the target and remove fields unavailable at prediction time.
- **Fit:** Train a median baseline and a regression pipeline.
- **Compare:** Measure MAE on validation data and inspect residuals.
- **Report:** Evaluate on held out examples and document limitations.
- **Pitfall:** Listing price may differ from the final sale price.

## Interview questions

<details><summary>What happens at the Fit stage in Price prediction?</summary>

Train a median baseline and a regression pipeline.

</details>

<details><summary>What happens at the Compare stage in Price prediction?</summary>

Measure MAE on validation data and inspect residuals.

</details>

<details><summary>What happens at the Report stage in Price prediction?</summary>

Evaluate on held out examples and document limitations.

</details>
