# Recurrent Neural Networks (RNN)

> Unroll a recurrent network across a sequence and track its hidden state.

## In one line

Unroll a recurrent network across a sequence and track its hidden state.

## Real-life analogy

A reader carries a short summary from one word to the next. The same update rule is used at each position.

## Why it exists

A support system reads a ticket one token at a time. Its hidden state carries a summary of earlier tokens into the next step.

## How it works

### 1. Input

Read the current token vector and previous hidden state.

### 2. Update

Combine both with shared weights and a nonlinear activation.

### 3. Repeat

Pass the new hidden state to the next time step.

### 4. Output

Use the final state or per-step outputs for prediction.

### Deeper explanation

A basic RNN computes h_t = tanh(W_x x_t + W_h h_(t-1) + b). The same parameters are reused at each step. Backpropagation through time carries gradients across the unrolled steps.

**Practice check:** With scalar weights equal to 1 and bias 0, the first state for x = 1 and h_0 = 0 is tanh(1), about 0.76.

## Small example

Unroll a scalar RNN with fixed weights. The same update is used at every step.

```python
from math import tanh
h = 0.0
for x in [1.0, 0.5, -0.2]:
    h = tanh(1.0 * x + 0.8 * h)
    print(round(h, 3))
```

## Unrolled state

At step t, the network reads x_t and h_(t-1), then produces h_t. A batch of sequences often has shape B × T × D; each hidden state has shape B × H. The same weights are reused for all T steps.

Use per-step outputs for token labeling or the final state for a sequence classification baseline. Padding needs masking or packed sequences so padding does not affect the result.

## Real project use

A support system reads a ticket one token at a time. Its hidden state carries a summary of earlier tokens into the next step.

### Try it

Use the Recurrent Neural Networks (RNN) workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Long sequences can cause vanishing or exploding gradients.

## Common mistakes

- Long sequences can cause vanishing or exploding gradients.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Update stage in Recurrent Neural Networks (RNN)?</summary>

Combine both with shared weights and a nonlinear activation.

</details>

<details><summary>What happens at the Repeat stage in Recurrent Neural Networks (RNN)?</summary>

Pass the new hidden state to the next time step.

</details>

<details><summary>What happens at the Output stage in Recurrent Neural Networks (RNN)?</summary>

Use the final state or per-step outputs for prediction.

</details>

## Quick revision

- **Input:** Read the current token vector and previous hidden state.
- **Update:** Combine both with shared weights and a nonlinear activation.
- **Repeat:** Pass the new hidden state to the next time step.
- **Output:** Use the final state or per-step outputs for prediction.
- **Pitfall:** Long sequences can cause vanishing or exploding gradients.
