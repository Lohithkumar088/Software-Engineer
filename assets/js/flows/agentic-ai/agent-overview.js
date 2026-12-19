FLOWS["agentic-ai/agent-overview"] = {
  "title": "Agents and workflows",
  "nodes": [
    {
      "id": "n0",
      "label": "Goal",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Plan",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Observe",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Stop",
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
          "label": "Goal",
          "note": "Define a bounded task and available tools."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Plan",
          "note": "Choose a next action based on the current state."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Observe",
          "note": "Run an authorized tool and inspect its result."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Stop",
          "note": "Return an answer or stop at a step and cost limit."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "An agent loop needs explicit stopping conditions.",
          "kind": "warn"
        }
      ]
    }
  ]
};
