FLOWS["ai-projects/local-assistant"] = {
  "title": "Local model assistant",
  "nodes": [
    {
      "id": "n0",
      "label": "Setup",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Call",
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
      "label": "Measure",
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
          "label": "Setup",
          "note": "Select a local model and confirm runtime resources."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Call",
          "note": "Send a bounded request to the local chat API."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Validate",
          "note": "Handle timeouts and check the response before displaying it."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Measure",
          "note": "Compare latency and quality on a fixed prompt set."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Keep the local service on a trusted network.",
          "kind": "warn"
        }
      ]
    }
  ]
};
