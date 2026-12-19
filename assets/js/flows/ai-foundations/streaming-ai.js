FLOWS["ai-foundations/streaming-ai"] = {
  "title": "Streaming AI systems",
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
      "label": "Window",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Score",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Publish",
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
          "note": "Read timestamped sensor events from a stream."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Window",
          "note": "Aggregate a time window and handle late events."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Score",
          "note": "Apply the model to each window of features."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Publish",
          "note": "Emit scores and monitor processing lag."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Late events can change an earlier window's result.",
          "kind": "warn"
        }
      ]
    }
  ]
};
