FLOWS["machine-learning/regularized-regression"] = {
  "title": "Ridge and Lasso regression",
  "nodes": [
    {
      "id": "n0",
      "label": "Fit",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Penalize",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Tune",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Inspect",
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
          "label": "Fit",
          "note": "Start with a linear regression baseline."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Penalize",
          "note": "Ridge uses an L2 penalty while Lasso uses L1."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Tune",
          "note": "Choose penalty strength on validation data after scaling."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Inspect",
          "note": "Compare coefficients and held out error."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Correlated features can make Lasso selection unstable.",
          "kind": "warn"
        }
      ]
    }
  ]
};
