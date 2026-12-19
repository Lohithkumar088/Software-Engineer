FLOWS["rag/rag-refresh"] = {
  "title": "Index refresh and operations",
  "nodes": [
    {
      "id": "n0",
      "label": "Detect",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Update",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Publish",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Monitor",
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
          "label": "Detect",
          "note": "Identify changed or deleted documents using stable IDs and versions."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Update",
          "note": "Replace old chunks and remove deleted entries."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Publish",
          "note": "Switch to a consistent index version after validation."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Monitor",
          "note": "Track freshness, search latency and retrieval failures."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "An append only refresh can leave deleted content searchable.",
          "kind": "warn"
        }
      ]
    }
  ]
};
