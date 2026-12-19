FLOWS["ai-foundations"] = {
  "title": "Artificial Intelligence",
  "nodes": [
    {
      "id": "n0",
      "label": "AI fundamentals",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Search and planning",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Knowledge and reason…",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Responsible AI",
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
          "label": "AI fundamentals",
          "note": "Distinguish AI, machine learning and deep learning through a concrete decision."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Search and planning",
          "note": "Explore how an agent selects actions in a state space."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Knowledge and reasoning",
          "note": "Represent facts and relationships to derive conclusions."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Responsible AI",
          "note": "Identify risks across data, model behavior and deployment."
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
