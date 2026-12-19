FLOWS["deep-learning/backpropagation"] = {
  "title": "Backpropagation",
  "nodes": [
    {
      "id": "n0",
      "label": "Forward",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Chain",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Gradient",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Update",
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
          "label": "Forward",
          "note": "Compute predictions and a scalar training loss."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Chain",
          "note": "Apply the chain rule backward through the computation graph."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Gradient",
          "note": "Accumulate derivatives for each trainable parameter.",
          "code": "x, target, w, lr = 2.0, 5.0, 1.0, 0.05\nprediction = w * x\nloss = (prediction - target) ** 2\ngrad = 2 * (prediction - target) * x\nw -= lr * grad\nprint(loss, w)",
          "lang": "python"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Update",
          "note": "Use an optimizer to take a step and repeat."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Exploding gradients can make updates unstable.",
          "kind": "warn"
        }
      ]
    }
  ]
};
