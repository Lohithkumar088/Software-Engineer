FLOWS["agentic-ai/mcp"] = {
  "title": "Model Context Protocol",
  "nodes": [
    {
      "id": "n0",
      "label": "Connect",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Discover",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Call",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Result",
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
          "label": "Connect",
          "note": "A host establishes a client connection to an MCP server."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Discover",
          "note": "The client lists available tools or resources."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Call",
          "note": "The host authorizes a selected tool call and passes validated arguments."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Result",
          "note": "The server returns structured results for the host to inspect."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A protocol connection does not automatically make a server trustworthy.",
          "kind": "warn"
        }
      ]
    }
  ]
};
