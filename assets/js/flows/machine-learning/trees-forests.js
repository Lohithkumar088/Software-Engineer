FLOWS["machine-learning/trees-forests"] = {
  "title": "Decision trees and random forests",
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
      "label": "Grow",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Ensemble",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Aggregate",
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
          "note": "Choose a feature and threshold that reduce impurity."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Grow",
          "note": "Repeat splits with limits on depth or leaf size."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Ensemble",
          "note": "Train many trees on resampled data with random feature subsets."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Aggregate",
          "note": "Average predictions or vote across trees."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A single deep tree can memorize noise.",
          "kind": "warn"
        }
      ]
    }
  ]
};
