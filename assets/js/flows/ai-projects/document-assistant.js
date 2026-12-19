FLOWS["ai-projects/document-assistant"] = {
  "title": "Document assistant",
  "nodes": [
    {
      "id": "n0",
      "label": "Index",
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
      "label": "Answer",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Evaluate",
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
          "label": "Index",
          "note": "Parse documents and index chunks with source IDs."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Retrieve",
          "note": "Search using the question and filter by access rights."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Answer",
          "note": "Send evidence to the model and request source citations."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Evaluate",
          "note": "Test answerable and unanswerable questions."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Do not send private documents to an unapproved model endpoint.",
          "kind": "warn"
        }
      ]
    }
  ]
};
