FLOWS["rag"] = {
  "title": "Retrieval Augmented Generation",
  "nodes": [
    {
      "id": "n0",
      "label": "RAG fundamentals",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Document parsing and…",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Embedding indexes",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Hybrid search",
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
          "label": "RAG fundamentals",
          "note": "Trace a question through retrieval and answer generation."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Document parsing and chunking",
          "note": "Choose passage boundaries that preserve context."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Embedding indexes",
          "note": "Build a searchable vector index with metadata."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Hybrid search",
          "note": "Combine keyword matching with semantic retrieval."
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
