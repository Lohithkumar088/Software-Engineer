FLOWS["machine-learning/ml-overview"] = {
  "title": "Machine learning workflow",
  "nodes": [
    {
      "id": "n0",
      "label": "Collect",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Split",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Fit",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Evaluate",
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
          "label": "Collect",
          "note": "Define features and the target for a house price dataset."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Split",
          "note": "Hold out data before fitting any preprocessing."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Fit",
          "note": "Train a baseline and a candidate on training data."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Evaluate",
          "note": "Compare on held out data using error metrics."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Repeatedly tuning on the test set leaks information.",
          "kind": "warn"
        }
      ]
    }
  ]
};
