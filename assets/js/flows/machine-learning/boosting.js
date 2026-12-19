FLOWS["machine-learning/boosting"] = {
  "title": "Gradient boosting",
  "nodes": [
    {
      "id": "n0",
      "label": "Baseline",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Residual",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Add",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Repeat",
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
          "label": "Baseline",
          "note": "Start with a simple constant prediction."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Residual",
          "note": "Compute the negative loss gradient for each example."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Add",
          "note": "Fit a small tree to that signal and scale its contribution."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Repeat",
          "note": "Add trees until validation performance stops improving."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Too many trees or a large learning rate can overfit.",
          "kind": "warn"
        }
      ]
    }
  ]
};
