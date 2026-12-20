# Long Short-Term Memory (LSTM)

> Trace how LSTM gates update cell memory and hidden state.

## In one line

Trace how LSTM gates update cell memory and hidden state.

## Real-life analogy

A reader keeps a notebook and a short spoken summary. Gates control what to erase, write and reveal from the notebook.

## Why it exists

A demand forecast uses a sequence of daily sales. An LSTM can retain information across days while updating its memory with each observation.

## How it works

### 1. Forget

Use a sigmoid gate to scale the previous cell state.

### 2. Input

Gate a candidate update before adding it to cell memory.

### 3. Output gate

Filter the transformed cell state to produce the hidden state.

### 4. Next step

Pass both cell and hidden states to the next token.

### Deeper explanation

An LSTM computes forget, input and output gates with sigmoid functions and a candidate with tanh. The cell update is c_t = f_t * c_(t-1) + i_t * candidate_t; the hidden state is h_t = o_t * tanh(c_t).

**Practice check:** If the previous cell is 2, forget is 0.5, input is 0.25 and candidate is 0.8, the new cell is 1.2. The output gate then scales tanh(1.2).

## Small example

A scalar LSTM cell with illustrative fixed weights. Each gate depends on the current input and previous hidden state.

```python
from math import exp, tanh
def sigmoid(x):
    return 1 / (1 + exp(-x))
def cell(x, h, c):
    f = sigmoid(0.7*x + 0.2*h)
    i = sigmoid(0.4*x + 0.3*h)
    g = tanh(0.8*x + 0.1*h)
    o = sigmoid(0.6*x + 0.2*h)
    c = f*c + i*g
    return o*tanh(c), c
h = c = 0.0
for x in [1.0, 0.5, -0.2]:
    h, c = cell(x, h, c)
    print(round(h, 3), round(c, 3))
```

## Gate equations

With u = [x_t, h_(t-1)], compute f = sigmoid(W_f u + b_f), i = sigmoid(W_i u + b_i), g = tanh(W_g u + b_g), and o = sigmoid(W_o u + b_o). Then c_t = f ⊙ c_(t-1) + i ⊙ g and h_t = o ⊙ tanh(c_t).

The gates are computed from the same input and previous hidden state; the diagram shows the order of explanation. LSTMs can help retain information over longer spans, but cost more than a basic RNN and still need careful training.

## Real project use

A demand forecast uses a sequence of daily sales. An LSTM can retain information across days while updating its memory with each observation.

### Try it

Use the Long Short-Term Memory (LSTM) workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: The cell state and hidden state are distinct; gates do not guarantee perfect memory.

## Common mistakes

- The cell state and hidden state are distinct; gates do not guarantee perfect memory.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Input stage in Long Short-Term Memory (LSTM)?</summary>

Gate a candidate update before adding it to cell memory.

</details>

<details><summary>What happens at the Output gate stage in Long Short-Term Memory (LSTM)?</summary>

Filter the transformed cell state to produce the hidden state.

</details>

<details><summary>What happens at the Next step stage in Long Short-Term Memory (LSTM)?</summary>

Pass both cell and hidden states to the next token.

</details>

## Quick revision

- **Forget:** Use a sigmoid gate to scale the previous cell state.
- **Input:** Gate a candidate update before adding it to cell memory.
- **Output gate:** Filter the transformed cell state to produce the hidden state.
- **Next step:** Pass both cell and hidden states to the next token.
- **Pitfall:** The cell state and hidden state are distinct; gates do not guarantee perfect memory.
