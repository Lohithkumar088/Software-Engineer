FLOWS["agentic-ai/react"] = {
  "title": "ReAct workflows",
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
      "label": "Act",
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
      "label": "Decide",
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
          "note": "Define the task and the permitted tools."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Act",
          "note": "Select a tool action from the current observations."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Observe",
          "note": "Inspect the tool result and update the task state."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Decide",
          "note": "Return a result or take another bounded action."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Record tool results and decisions without requiring private reasoning traces.",
          "kind": "warn"
        }
      ]
    }
  ]
};
