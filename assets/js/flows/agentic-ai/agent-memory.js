FLOWS["agentic-ai/agent-memory"] = {
  "title": "Agent memory",
  "nodes": [
    {
      "id": "n0",
      "label": "Context",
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
      "label": "Forget",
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
          "label": "Context",
          "note": "Keep the recent turns needed for the current task."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Store",
          "note": "Persist only useful data under a clear retention policy."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Retrieve",
          "note": "Fetch relevant authorized memories for the next turn."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Forget",
          "note": "Allow correction and deletion of stored information."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Memory can preserve errors and sensitive data.",
          "kind": "warn"
        }
      ]
    }
  ]
};
