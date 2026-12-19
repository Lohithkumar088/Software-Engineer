FLOWS["machine-learning/evaluation"] = {
  "title": "Model evaluation",
  "nodes": [
    {
      "id": "n0",
      "label": "Split",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Predict",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Measure",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Decide",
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
          "label": "Split",
          "note": "Choose random, grouped or time ordered splits to match deployment."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Predict",
          "note": "Generate predictions on data not used to fit the model."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Measure",
          "note": "Use precision and recall for classification or MAE for regression."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Decide",
          "note": "Inspect error slices and tune on validation data before final testing."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Accuracy can be misleading on imbalanced data.",
          "kind": "warn"
        }
      ]
    }
  ]
};
