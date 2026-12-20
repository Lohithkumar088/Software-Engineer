FLOWS["deep-learning/rnn"] = {
  "title": "Recurrent Neural Networks (RNN)",
  "nodes": [
    {
      "id": "n0",
      "label": "Input",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Update",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Repeat",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Output",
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
          "label": "Input",
          "note": "Read the current token vector and previous hidden state."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Update",
          "note": "Combine both with shared weights and a nonlinear activation."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Repeat",
          "note": "Pass the new hidden state to the next time step.",
          "code": "from math import tanh\nh = 0.0\nfor x in [1.0, 0.5, -0.2]:\n    h = tanh(1.0 * x + 0.8 * h)\n    print(round(h, 3))",
          "lang": "python"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Output",
          "note": "Use the final state or per-step outputs for prediction."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Long sequences can cause vanishing or exploding gradients.",
          "kind": "warn"
        }
      ]
    }
  ]
};
