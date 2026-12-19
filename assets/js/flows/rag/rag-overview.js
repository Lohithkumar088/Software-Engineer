FLOWS["rag/rag-overview"] = {
  "title": "RAG fundamentals",
  "nodes": [
    {
      "id": "n0",
      "label": "Ingest",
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
      "label": "Retrieve",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Generate",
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
          "label": "Ingest",
          "note": "Extract text from documents and split it into useful passages."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Index",
          "note": "Store passages with embeddings and source metadata."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Retrieve",
          "note": "Search for passages relevant to the question."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Generate",
          "note": "Give the model selected passages and request cited answers."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Retrieval does not guarantee that the answer is supported.",
          "kind": "warn"
        }
      ]
    }
  ]
};
