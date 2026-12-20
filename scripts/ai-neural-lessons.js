// Focused examples for the neural network lessons in the AI curriculum.
module.exports = {
  extras: {
    "deep-learning/ann": [
      "## Shapes and training", "",
      "For a batch of B samples with D features, the input has shape B × D. A dense layer with H units produces B × H values using a D × H weight matrix and H biases. Apply an activation elementwise.",
      "", "Split data into training and validation sets before fitting scalers. Compare validation loss with a simple baseline; use a held-out test set for final evaluation.", ""
    ],
    "deep-learning/rnn": [
      "## Unrolled state", "",
      "At step t, the network reads x_t and h_(t-1), then produces h_t. A batch of sequences often has shape B × T × D; each hidden state has shape B × H. The same weights are reused for all T steps.",
      "", "Use per-step outputs for token labeling or the final state for a sequence classification baseline. Padding needs masking or packed sequences so padding does not affect the result.", ""
    ],
    "deep-learning/lstm": [
      "## Gate equations", "",
      "With u = [x_t, h_(t-1)], compute f = sigmoid(W_f u + b_f), i = sigmoid(W_i u + b_i), g = tanh(W_g u + b_g), and o = sigmoid(W_o u + b_o). Then c_t = f ⊙ c_(t-1) + i ⊙ g and h_t = o ⊙ tanh(c_t).",
      "", "The gates are computed from the same input and previous hidden state; the diagram shows the order of explanation. LSTMs can help retain information over longer spans, but cost more than a basic RNN and still need careful training.", ""
    ]
  },
  cases: {
    "deep-learning/ann": "A shop estimates demand from price and promotions. Feed scaled features into a dense network and compare predictions with held-out sales.",
    "deep-learning/rnn": "A support system reads a ticket one token at a time. Its hidden state carries a summary of earlier tokens into the next step.",
    "deep-learning/lstm": "A demand forecast uses a sequence of daily sales. An LSTM can retain information across days while updating its memory with each observation."
  },
  analogies: {
    "deep-learning/ann": "A panel of simple scorers combines evidence from several inputs. Hidden layers transform those scores before the final decision.",
    "deep-learning/rnn": "A reader carries a short summary from one word to the next. The same update rule is used at each position.",
    "deep-learning/lstm": "A reader keeps a notebook and a short spoken summary. Gates control what to erase, write and reveal from the notebook."
  },
  deepDives: {
    "deep-learning/ann": [
      "A dense neuron computes z = w·x + b and applies an activation. During training, backpropagation computes gradients of the loss and an optimizer updates the weights.",
      "For x = [2, 1], weights [0.5, -1] and bias 0.5, z = 0.5. ReLU returns 0.5."
    ],
    "deep-learning/rnn": [
      "A basic RNN computes h_t = tanh(W_x x_t + W_h h_(t-1) + b). The same parameters are reused at each step. Backpropagation through time carries gradients across the unrolled steps.",
      "With scalar weights equal to 1 and bias 0, the first state for x = 1 and h_0 = 0 is tanh(1), about 0.76."
    ],
    "deep-learning/lstm": [
      "An LSTM computes forget, input and output gates with sigmoid functions and a candidate with tanh. The cell update is c_t = f_t * c_(t-1) + i_t * candidate_t; the hidden state is h_t = o_t * tanh(c_t).",
      "If the previous cell is 2, forget is 0.5, input is 0.25 and candidate is 0.8, the new cell is 1.2. The output gate then scales tanh(1.2)."
    ]
  },
  examples: {
    "deep-learning/ann": ["python", "A single dense neuron with ReLU, using only Python.", "x = [2.0, 1.0]\nw = [0.5, -1.0]\nb = 0.5\nz = sum(a * b_i for a, b_i in zip(x, w)) + b\nprint(max(0.0, z))  # 0.5"],
    "deep-learning/rnn": ["python", "Unroll a scalar RNN with fixed weights. The same update is used at every step.", "from math import tanh\nh = 0.0\nfor x in [1.0, 0.5, -0.2]:\n    h = tanh(1.0 * x + 0.8 * h)\n    print(round(h, 3))"],
    "deep-learning/lstm": ["python", "A scalar LSTM cell with illustrative fixed weights. Each gate depends on the current input and previous hidden state.", "from math import exp, tanh\ndef sigmoid(x):\n    return 1 / (1 + exp(-x))\ndef cell(x, h, c):\n    f = sigmoid(0.7*x + 0.2*h)\n    i = sigmoid(0.4*x + 0.3*h)\n    g = tanh(0.8*x + 0.1*h)\n    o = sigmoid(0.6*x + 0.2*h)\n    c = f*c + i*g\n    return o*tanh(c), c\nh = c = 0.0\nfor x in [1.0, 0.5, -0.2]:\n    h, c = cell(x, h, c)\n    print(round(h, 3), round(c, 3))"]
  }
};
