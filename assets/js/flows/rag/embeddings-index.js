FLOWS["rag/embeddings-index"] = {
  "title": "Embedding indexes",
  "nodes": [
    {
      "id": "n0",
      "label": "Encode",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Store",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Query",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Filter",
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
          "label": "Encode",
          "note": "Embed each passage using the chosen embedding model."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Store",
          "note": "Save vectors with text IDs and access metadata."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Query",
          "note": "Embed the question using the same model and search by similarity."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Filter",
          "note": "Enforce user access constraints before returning candidates."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Changing embedding models generally requires reindexing.",
          "kind": "warn"
        }
      ]
    }
  ]
};
