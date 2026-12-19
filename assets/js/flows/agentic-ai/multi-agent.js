FLOWS["agentic-ai/multi-agent"] = {
  "title": "Multi agent orchestration",
  "nodes": [
    {
      "id": "n0",
      "label": "Delegate",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Execute",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Combine",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Review",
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
          "label": "Delegate",
          "note": "Assign bounded subtasks to specialized workers."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Execute",
          "note": "Each worker uses its own permitted tools."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Combine",
          "note": "The coordinator checks and combines results."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Review",
          "note": "Handle disagreement and timeouts before delivering the result."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "More agents can add latency and cost without improving quality.",
          "kind": "warn"
        }
      ]
    }
  ]
};
