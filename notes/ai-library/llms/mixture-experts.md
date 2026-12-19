# Mixture of experts

> Understand sparse routing in an expert model.

## In one line

Understand sparse routing in an expert model.

## How it works

### 1. Route

A learned router scores experts for each token.

### 2. Select

Choose a small subset of experts for computation.

### 3. Combine

Combine the selected expert outputs using routing weights.

### 4. Balance

Monitor routing and use load balancing during training.

## Worked scenario

A model answers a question about a short passage. Track prompt tokens, generated tokens, cache use and the effect of a longer context.

For this lesson, trace the scenario through Route → Select → Combine → Balance. Identify the input and output of each stage.

## Watch out

Total model size can be much larger than active parameters per token.

## Try it

Use the Mixture of experts workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Total model size can be much larger than active parameters per token.

## Quick revision

- **Route:** A learned router scores experts for each token.
- **Select:** Choose a small subset of experts for computation.
- **Combine:** Combine the selected expert outputs using routing weights.
- **Balance:** Monitor routing and use load balancing during training.
- **Pitfall:** Total model size can be much larger than active parameters per token.

## Interview questions

<details><summary>What happens at the Select stage in Mixture of experts?</summary>

Choose a small subset of experts for computation.

</details>

<details><summary>What happens at the Combine stage in Mixture of experts?</summary>

Combine the selected expert outputs using routing weights.

</details>

<details><summary>What happens at the Balance stage in Mixture of experts?</summary>

Monitor routing and use load balancing during training.

</details>
