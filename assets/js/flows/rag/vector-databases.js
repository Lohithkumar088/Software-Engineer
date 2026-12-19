FLOWS["rag/vector-databases"] = {
  "title": "Vector databases",
  "nodes": [
    {
      "id": "n0",
      "label": "Insert",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Index",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Search",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Measure",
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
          "label": "Insert",
          "note": "Store vectors with stable document IDs and metadata."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Index",
          "note": "Choose an exact or approximate nearest neighbor index."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Search",
          "note": "Query with a compatible vector and authorization filters."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Measure",
          "note": "Compare recall and latency as the index grows."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Approximate search can miss true nearest neighbors.",
          "kind": "warn"
        }
      ]
    }
  ]
};
