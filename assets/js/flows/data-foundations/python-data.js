FLOWS["data-foundations/python-data"] = {
  "title": "Python for data work",
  "nodes": [
    {
      "id": "n0",
      "label": "Load",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Inspect",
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
      "label": "Export",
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
          "label": "Load",
          "note": "Read a CSV with explicit types where needed."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Inspect",
          "note": "Review columns, missing values and representative rows."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Transform",
          "note": "Filter rows and derive a new column using vectorized operations."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Export",
          "note": "Save a cleaned table without the accidental index column."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Check types after parsing dates and numeric fields.",
          "kind": "warn"
        }
      ]
    }
  ]
};
