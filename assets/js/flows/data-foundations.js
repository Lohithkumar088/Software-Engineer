FLOWS["data-foundations"] = {
  "title": "Data Foundations",
  "nodes": [
    {
      "id": "n0",
      "label": "Python for data work",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "NumPy and arrays",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "SQL for analytics",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Exploratory data ana…",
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
          "label": "Python for data work",
          "note": "Load, inspect and transform a small table with pandas."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "NumPy and arrays",
          "note": "Understand shapes and vectorized numerical operations."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "SQL for analytics",
          "note": "Aggregate and join tables for a modeling dataset."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Exploratory data analysis",
          "note": "Use plots to discover patterns and data quality issues."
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
