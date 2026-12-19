FLOWS["agentic-ai/agent-approval"] = {
  "title": "Human approval and limits",
  "nodes": [
    {
      "id": "n0",
      "label": "Classify",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Propose",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Approve",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Recover",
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
          "label": "Classify",
          "note": "Separate read only actions from changes with external impact."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Propose",
          "note": "Show the intended action and its scope to the reviewer."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Approve",
          "note": "Execute only after the required authorization is recorded."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Recover",
          "note": "Track results and handle retries without duplicate actions."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A model's confidence is not authorization.",
          "kind": "warn"
        }
      ]
    }
  ]
};
