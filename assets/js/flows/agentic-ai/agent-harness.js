FLOWS["agentic-ai/agent-harness"] = {
  "title": "Agent harnesses and loops",
  "nodes": [
    {
      "id": "n0",
      "label": "Configure",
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
      "label": "Finish",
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
          "label": "Configure",
          "note": "Set instructions, tools, context and budgets in the harness."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Act",
          "note": "Ask the model for a next action and validate it."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Observe",
          "note": "Record results and decide whether another step is needed.",
          "code": "pending = ['draft', 'review']\nfor step in range(4):\n    if not pending:\n        break\n    print('Action:', pending.pop(0))\nelse:\n    print('Step budget reached')",
          "lang": "python"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Finish",
          "note": "Stop on completion, failure or budget exhaustion."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Repeated actions can create loops and unexpected costs.",
          "kind": "warn"
        }
      ]
    }
  ]
};
