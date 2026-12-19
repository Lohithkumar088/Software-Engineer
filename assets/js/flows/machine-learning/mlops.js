FLOWS["machine-learning/mlops"] = {
  "title": "ML deployment and monitoring",
  "nodes": [
    {
      "id": "n0",
      "label": "Version",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Deploy",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Monitor",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Respond",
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
          "label": "Version",
          "note": "Record data, code, parameters and the trained artifact."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Deploy",
          "note": "Package preprocessing and inference behind a stable API."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Monitor",
          "note": "Track input distributions, latency and delayed quality labels."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Respond",
          "note": "Investigate drift and roll back or retrain after validation."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Input drift alone does not prove accuracy has fallen.",
          "kind": "warn"
        }
      ]
    }
  ]
};
