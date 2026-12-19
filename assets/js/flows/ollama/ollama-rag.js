FLOWS["ollama/ollama-rag"] = {
  "title": "Local RAG with Ollama",
  "nodes": [
    {
      "id": "n0",
      "label": "Prepare",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Retrieve",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Generate",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Check",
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
          "label": "Prepare",
          "note": "Chunk documents and generate local embeddings."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Retrieve",
          "note": "Search the index for passages relevant to the question."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Generate",
          "note": "Send selected passages and the question to a local chat model."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Check",
          "note": "Verify citations and handle questions without evidence."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Local inference does not remove the need for access control.",
          "kind": "warn"
        }
      ]
    }
  ]
};
