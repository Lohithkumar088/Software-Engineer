FLOWS["agentic-ai"] = {
  "title": "Agentic AI",
  "nodes": [
    {
      "id": "n0",
      "label": "Agents and workflows",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Tool calling",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Agent memory",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Multi agent orchestr…",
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
          "label": "Agents and workflows",
          "note": "Distinguish a fixed workflow from a tool using agent."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Tool calling",
          "note": "Connect model requests to validated application actions."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Agent memory",
          "note": "Separate conversation context from durable memory."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Multi agent orchestration",
          "note": "Coordinate specialists with explicit responsibilities."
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
