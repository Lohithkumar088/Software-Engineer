# Attention mechanism

> Calculate how a token weights other tokens.

## In one line

Calculate how a token weights other tokens.

## Real-life analogy

A series of filters extracts increasingly complex patterns from an image.

## Why it exists

An image classifier distinguishes bicycles from cars. Trace pixel tensors through learned filters and compare predictions with labels on unseen images.

## How it works

### 1. Project

Map token representations into queries, keys and values.

### 2. Score

Compute scaled query key dot products and apply a causal mask if needed.

### 3. Normalize

Apply softmax over allowed key positions.

### 4. Combine

Weight value vectors by attention scores to form the output.

### Deeper explanation

Scaled dot product attention computes softmax(QKᵀ / sqrt(d))V. A causal mask removes future positions before softmax. Each row of the resulting weights sums to one over allowed positions.

**Practice check:** For two equal allowed scores, softmax assigns each weight 0.5. The output is the average of their value vectors.

## Small example

Requires NumPy. This toy example computes unmasked scaled dot product attention.

```python
import numpy as np
Q = K = np.array([[1., 0.], [0., 1.]])
V = np.array([[2., 1.], [0., 3.]])
scores = Q @ K.T / np.sqrt(Q.shape[-1])
weights = np.exp(scores - scores.max(axis=-1, keepdims=True))
weights /= weights.sum(axis=-1, keepdims=True)
print(weights @ V)
```

## Real project use

An image classifier distinguishes bicycles from cars. Trace pixel tensors through learned filters and compare predictions with labels on unseen images.

### Try it

Use the Attention mechanism workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Attention weights are not a reliable explanation of a model decision.

## Common mistakes

- Attention weights are not a reliable explanation of a model decision.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Score stage in Attention mechanism?</summary>

Compute scaled query key dot products and apply a causal mask if needed.

</details>

<details><summary>What happens at the Normalize stage in Attention mechanism?</summary>

Apply softmax over allowed key positions.

</details>

<details><summary>What happens at the Combine stage in Attention mechanism?</summary>

Weight value vectors by attention scores to form the output.

</details>

## Quick revision

- **Project:** Map token representations into queries, keys and values.
- **Score:** Compute scaled query key dot products and apply a causal mask if needed.
- **Normalize:** Apply softmax over allowed key positions.
- **Combine:** Weight value vectors by attention scores to form the output.
- **Pitfall:** Attention weights are not a reliable explanation of a model decision.
