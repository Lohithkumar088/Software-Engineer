# Neural networks

> Follow a forward pass through a small network.

## In one line

Follow a forward pass through a small network.

## How it works

### 1. Input

Represent a sample as a vector of numbers.

### 2. Layer

Compute weighted sums and add biases.

### 3. Activate

Apply nonlinear activations so layers can model complex functions.

### 4. Output

Transform final scores into task predictions.

## Worked scenario

An image classifier distinguishes bicycles from cars. Trace pixel tensors through learned filters and compare predictions with labels on unseen images.

For this lesson, trace the scenario through Input → Layer → Activate → Output. Identify the input and output of each stage.

## Watch out

Stacked linear layers without nonlinearities are still linear.

## Try it

Use the Neural networks workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Stacked linear layers without nonlinearities are still linear.

## Quick revision

- **Input:** Represent a sample as a vector of numbers.
- **Layer:** Compute weighted sums and add biases.
- **Activate:** Apply nonlinear activations so layers can model complex functions.
- **Output:** Transform final scores into task predictions.
- **Pitfall:** Stacked linear layers without nonlinearities are still linear.

## Interview questions

<details><summary>What happens at the Layer stage in Neural networks?</summary>

Compute weighted sums and add biases.

</details>

<details><summary>What happens at the Activate stage in Neural networks?</summary>

Apply nonlinear activations so layers can model complex functions.

</details>

<details><summary>What happens at the Output stage in Neural networks?</summary>

Transform final scores into task predictions.

</details>
