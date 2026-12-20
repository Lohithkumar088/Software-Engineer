# Artificial Neural Networks (ANN)

> Build a dense neural network and trace one prediction.

## In one line

Build a dense neural network and trace one prediction.

## Real-life analogy

A panel of simple scorers combines evidence from several inputs. Hidden layers transform those scores before the final decision.

## Why it exists

A shop estimates demand from price and promotions. Feed scaled features into a dense network and compare predictions with held-out sales.

## How it works

### 1. Inputs

Scale input features and pass them to the input layer.

### 2. Dense layer

Each neuron sums its weighted inputs and adds a bias.

### 3. Activation

Apply a nonlinear function such as ReLU to hidden values.

### 4. Prediction

Convert the final scores into outputs and use a loss to measure error.

### Deeper explanation

A dense neuron computes z = w·x + b and applies an activation. During training, backpropagation computes gradients of the loss and an optimizer updates the weights.

**Practice check:** For x = [2, 1], weights [0.5, -1] and bias 0.5, z = 0.5. ReLU returns 0.5.

## Small example

A single dense neuron with ReLU, using only Python.

```python
x = [2.0, 1.0]
w = [0.5, -1.0]
b = 0.5
z = sum(a * b_i for a, b_i in zip(x, w)) + b
print(max(0.0, z))  # 0.5
```

## Shapes and training

For a batch of B samples with D features, the input has shape B × D. A dense layer with H units produces B × H values using a D × H weight matrix and H biases. Apply an activation elementwise.

Split data into training and validation sets before fitting scalers. Compare validation loss with a simple baseline; use a held-out test set for final evaluation.

## Real project use

A shop estimates demand from price and promotions. Feed scaled features into a dense network and compare predictions with held-out sales.

### Try it

Use the Artificial Neural Networks (ANN) workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: An activation is not a substitute for fitting weights on training data.

## Common mistakes

- An activation is not a substitute for fitting weights on training data.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Dense layer stage in Artificial Neural Networks (ANN)?</summary>

Each neuron sums its weighted inputs and adds a bias.

</details>

<details><summary>What happens at the Activation stage in Artificial Neural Networks (ANN)?</summary>

Apply a nonlinear function such as ReLU to hidden values.

</details>

<details><summary>What happens at the Prediction stage in Artificial Neural Networks (ANN)?</summary>

Convert the final scores into outputs and use a loss to measure error.

</details>

## Quick revision

- **Inputs:** Scale input features and pass them to the input layer.
- **Dense layer:** Each neuron sums its weighted inputs and adds a bias.
- **Activation:** Apply a nonlinear function such as ReLU to hidden values.
- **Prediction:** Convert the final scores into outputs and use a loss to measure error.
- **Pitfall:** An activation is not a substitute for fitting weights on training data.
