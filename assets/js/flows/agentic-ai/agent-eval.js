FLOWS["agentic-ai/agent-eval"] = {
  "title": "Agent evaluation and audit",
  "nodes": [
    {
      "id": "n0",
      "label": "Cases",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Trace",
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
      "label": "Improve",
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
          "label": "Cases",
          "note": "Define tasks with expected outcomes and allowed actions."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Trace",
          "note": "Record tool calls, results, costs and errors."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Score",
          "note": "Measure success and policy violations across cases."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Improve",
          "note": "Review failures and update the harness with regression cases."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Do not log secrets or full sensitive tool responses.",
          "kind": "warn"
        }
      ]
    }
  ]
};
