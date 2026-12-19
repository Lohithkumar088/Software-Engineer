FLOWS["machine-learning/knn"] = {
  "title": "Nearest neighbors",
  "nodes": [
    {
      "id": "n0",
      "label": "Scale",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Measure",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Vote",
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
          "label": "Scale",
          "note": "Fit feature scaling on the training split."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Measure",
          "note": "Compute distances from the query to training samples."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Vote",
          "note": "Choose K neighbors and aggregate their labels."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Tune",
          "note": "Compare K values on validation data."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Distance becomes less informative in high dimensions.",
          "kind": "warn"
        }
      ]
    }
  ]
};
