FLOWS["ai-foundations/hybrid-ai"] = {
  "title": "Hybrid AI architecture",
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
      "label": "Route",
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
      "label": "Audit",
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
          "note": "Identify data sensitivity and the task's compute needs."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Route",
          "note": "Send eligible requests to the appropriate local or hosted model."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Validate",
          "note": "Check output against the same task requirements."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Audit",
          "note": "Record routing decisions and resource use without logging secrets."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A fallback to cloud can violate a local data policy.",
          "kind": "warn"
        }
      ]
    }
  ]
};
