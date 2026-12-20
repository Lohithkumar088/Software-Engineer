FLOWS["deep-learning/lstm"] = {
  "title": "Long Short-Term Memory (LSTM)",
  "nodes": [
    {
      "id": "n0",
      "label": "Forget",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Input",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Output gate",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Next step",
      "sub": "Stage 4",
      "x": 885,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    }
  ],
  "scenarios": [
    {
      "name": "Walkthrough",
      "steps": [
        {
          "at": "n0",
          "label": "Forget",
          "note": "Use a sigmoid gate to scale the previous cell state."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Input",
          "note": "Gate a candidate update before adding it to cell memory."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Output gate",
          "note": "Filter the transformed cell state to produce the hidden state.",
          "code": "from math import exp, tanh\ndef sigmoid(x):\n    return 1 / (1 + exp(-x))\ndef cell(x, h, c):\n    f = sigmoid(0.7*x + 0.2*h)\n    i = sigmoid(0.4*x + 0.3*h)\n    g = tanh(0.8*x + 0.1*h)\n    o = sigmoid(0.6*x + 0.2*h)\n    c = f*c + i*g\n    return o*tanh(c), c\nh = c = 0.0\nfor x in [1.0, 0.5, -0.2]:\n    h, c = cell(x, h, c)\n    print(round(h, 3), round(c, 3))",
          "lang": "python"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Next step",
          "note": "Pass both cell and hidden states to the next token."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "The cell state and hidden state are distinct; gates do not guarantee perfect memory.",
          "kind": "warn"
        }
      ]
    }
  ]
};
