FLOWS["machine-learning/feature-engineering"] = {
  "title": "Feature engineering",
  "nodes": [
    {
      "id": "n0",
      "label": "Define",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Construct",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Transform",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Select",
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
          "label": "Define",
          "note": "Identify what information is available at prediction time."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Construct",
          "note": "Derive features such as prior purchase count over 30 days."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Transform",
          "note": "Encode categories and scale or transform skewed variables."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Select",
          "note": "Compare feature sets on validation data."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A feature calculated after the outcome is target leakage.",
          "kind": "warn"
        }
      ]
    }
  ]
};
