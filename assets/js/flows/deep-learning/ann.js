FLOWS["deep-learning/ann"] = {
  "title": "Artificial Neural Networks (ANN)",
  "nodes": [
    {
      "id": "n0",
      "label": "Inputs",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Dense layer",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Activation",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Prediction",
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
          "label": "Inputs",
          "note": "Scale input features and pass them to the input layer."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Dense layer",
          "note": "Each neuron sums its weighted inputs and adds a bias."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Activation",
          "note": "Apply a nonlinear function such as ReLU to hidden values.",
          "code": "x = [2.0, 1.0]\nw = [0.5, -1.0]\nb = 0.5\nz = sum(a * b_i for a, b_i in zip(x, w)) + b\nprint(max(0.0, z))  # 0.5",
          "lang": "python"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Prediction",
          "note": "Convert the final scores into outputs and use a loss to measure error."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "An activation is not a substitute for fitting weights on training data.",
          "kind": "warn"
        }
      ]
    }
  ]
};
