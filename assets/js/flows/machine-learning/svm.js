FLOWS["machine-learning/svm"] = {
  "title": "Support vector machines",
  "nodes": [
    {
      "id": "n0",
      "label": "Map",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Margin",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Kernel",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Tune",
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
          "label": "Map",
          "note": "Represent examples as feature vectors."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Margin",
          "note": "Find a boundary with a wide margin and penalize violations."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Kernel",
          "note": "Use a kernel when a nonlinear boundary is appropriate."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Tune",
          "note": "Validate regularization and kernel settings."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Feature scaling and hyperparameters strongly affect results.",
          "kind": "warn"
        }
      ]
    }
  ]
};
