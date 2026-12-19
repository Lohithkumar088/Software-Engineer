# AI evaluation pipeline

> Compare prompt or model versions on a fixed dataset.

## In one line

Compare prompt or model versions on a fixed dataset.

## How it works

### 1. Dataset

Collect representative cases with expected properties.

### 2. Run

Record outputs and version information for each candidate.

### 3. Score

Compute task metrics and review a sample of failures.

### 4. Compare

Report changes by category and investigate regressions.

## Worked scenario

Build a small prototype with a fixed evaluation set. Record the baseline, the candidate result and at least one failure case before deciding what to improve.

For this lesson, trace the scenario through Dataset → Run → Score → Compare. Identify the input and output of each stage.

## Watch out

Keep a held out set separate from prompt development.

## Try it

Use the AI evaluation pipeline workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Keep a held out set separate from prompt development.

## Quick revision

- **Dataset:** Collect representative cases with expected properties.
- **Run:** Record outputs and version information for each candidate.
- **Score:** Compute task metrics and review a sample of failures.
- **Compare:** Report changes by category and investigate regressions.
- **Pitfall:** Keep a held out set separate from prompt development.

## Interview questions

<details><summary>What happens at the Run stage in AI evaluation pipeline?</summary>

Record outputs and version information for each candidate.

</details>

<details><summary>What happens at the Score stage in AI evaluation pipeline?</summary>

Compute task metrics and review a sample of failures.

</details>

<details><summary>What happens at the Compare stage in AI evaluation pipeline?</summary>

Report changes by category and investigate regressions.

</details>
