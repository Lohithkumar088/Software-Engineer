FLOWS["agentic-ai/tool-calling"] = {
  "title": "Tool calling",
  "nodes": [
    {
      "id": "n0",
      "label": "Describe",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Request",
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
      "label": "Return",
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
          "label": "Describe",
          "note": "Provide a typed schema for each available tool."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Request",
          "note": "The model proposes a tool and arguments."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Validate",
          "note": "Check arguments and authorization before execution."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Return",
          "note": "Send the tool result back for the next model step."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Never execute arbitrary model generated commands without review.",
          "kind": "warn"
        }
      ]
    }
  ]
};
