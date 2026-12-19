FLOWS["machine-learning"] = {
  "title": "Machine Learning",
  "nodes": [
    {
      "id": "n0",
      "label": "Machine learning wor…",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Data preprocessing",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Feature engineering",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Statistics for ML",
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
          "label": "Machine learning workflow",
          "note": "Follow a supervised model from labeled examples to predictions."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Data preprocessing",
          "note": "Handle missing values, duplicates and categorical inputs."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Feature engineering",
          "note": "Construct useful signals without leaking future information."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Statistics for ML",
          "note": "Use distributions and uncertainty to interpret data."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Work through the foundations before attempting the advanced lessons.",
          "kind": "warn"
        }
      ]
    }
  ]
};
