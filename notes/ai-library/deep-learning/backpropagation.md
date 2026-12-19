# Backpropagation

> Understand how gradients update network weights.

## In one line

Understand how gradients update network weights.

## How it works

### 1. Forward

Compute predictions and a scalar training loss.

### 2. Chain

Apply the chain rule backward through the computation graph.

### 3. Gradient

Accumulate derivatives for each trainable parameter.

### 4. Update

Use an optimizer to take a step and repeat.

## Deeper explanation

For a scalar prediction w*x and loss (w*x-y)², the derivative with respect to w is 2*(w*x-y)*x. The optimizer subtracts learning rate times this derivative.

## Practice check

With w=1, x=2, y=5 and learning rate 0.05, the gradient is -12 and the next weight is 1.6.

## Worked scenario

An image classifier distinguishes bicycles from cars. Trace pixel tensors through learned filters and compare predictions with labels on unseen images.

For this lesson, trace the scenario through Forward → Chain → Gradient → Update. Identify the input and output of each stage.

## Small example

A single scalar weight with squared error and one gradient step.

```python
x, target, w, lr = 2.0, 5.0, 1.0, 0.05
prediction = w * x
loss = (prediction - target) ** 2
grad = 2 * (prediction - target) * x
w -= lr * grad
print(loss, w)
```

## Watch out

Exploding gradients can make updates unstable.

## Try it

Use the Backpropagation workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Exploding gradients can make updates unstable.

## Quick revision

- **Forward:** Compute predictions and a scalar training loss.
- **Chain:** Apply the chain rule backward through the computation graph.
- **Gradient:** Accumulate derivatives for each trainable parameter.
- **Update:** Use an optimizer to take a step and repeat.
- **Pitfall:** Exploding gradients can make updates unstable.

## Interview questions

<details><summary>What happens at the Chain stage in Backpropagation?</summary>

Apply the chain rule backward through the computation graph.

</details>

<details><summary>What happens at the Gradient stage in Backpropagation?</summary>

Accumulate derivatives for each trainable parameter.

</details>

<details><summary>What happens at the Update stage in Backpropagation?</summary>

Use an optimizer to take a step and repeat.

</details>
