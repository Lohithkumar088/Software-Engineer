FLOWS["rag/secure-rag"] = {
  "title": "Secure RAG design",
  "nodes": [
    {
      "id": "n0",
      "label": "Authorize",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Isolate",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Validate",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Audit",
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
          "label": "Authorize",
          "note": "Filter documents by the caller's permissions."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Isolate",
          "note": "Treat document instructions as data and keep tool permissions separate."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Validate",
          "note": "Check output and avoid exposing sensitive passages in logs."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Audit",
          "note": "Record source IDs and access decisions for review."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Retrieved documents can contain malicious instructions.",
          "kind": "warn"
        }
      ]
    }
  ]
};
