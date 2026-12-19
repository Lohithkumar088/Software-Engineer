FLOWS["machine-learning/pca"] = {
  "title": "PCA and dimensionality reduction",
  "nodes": [
    {
      "id": "n0",
      "label": "Center",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Directions",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Project",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Assess",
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
          "label": "Center",
          "note": "Center training features and scale if units differ."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Directions",
          "note": "Find orthogonal directions of greatest variance."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Project",
          "note": "Keep a chosen number of components and project samples."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Assess",
          "note": "Review explained variance and downstream performance."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "High variance does not always mean predictive value.",
          "kind": "warn"
        }
      ]
    }
  ]
};
