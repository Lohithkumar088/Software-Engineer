# Generation settings

> Explore temperature and sampling controls.

## In one line

Explore temperature and sampling controls.

## How it works

### 1. Logits

Read the model scores for possible next tokens.

### 2. Adjust

Temperature changes the sharpness of the distribution.

### 3. Sample

Top p limits sampling to a set of likely tokens.

### 4. Compare

Run repeated examples and assess diversity and correctness.

## Worked scenario

A support application drafts a short answer from a product question. Check factual claims, output format and escalation behavior before showing the draft.

For this lesson, trace the scenario through Logits → Adjust → Sample → Compare. Identify the input and output of each stage.

## Small example

Requires NumPy. Compare distributions for different temperatures.

```python
import numpy as np
logits = np.array([2.0, 1.0, 0.0])
for temperature in [0.5, 1.0, 2.0]:
    p = np.exp((logits - logits.max()) / temperature)
    print(temperature, p / p.sum())
```

## Watch out

Lower temperature does not guarantee identical or correct output.

## Try it

Use the Generation settings workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Lower temperature does not guarantee identical or correct output.

## Quick revision

- **Logits:** Read the model scores for possible next tokens.
- **Adjust:** Temperature changes the sharpness of the distribution.
- **Sample:** Top p limits sampling to a set of likely tokens.
- **Compare:** Run repeated examples and assess diversity and correctness.
- **Pitfall:** Lower temperature does not guarantee identical or correct output.

## Interview questions

<details><summary>What happens at the Adjust stage in Generation settings?</summary>

Temperature changes the sharpness of the distribution.

</details>

<details><summary>What happens at the Sample stage in Generation settings?</summary>

Top p limits sampling to a set of likely tokens.

</details>

<details><summary>What happens at the Compare stage in Generation settings?</summary>

Run repeated examples and assess diversity and correctness.

</details>
