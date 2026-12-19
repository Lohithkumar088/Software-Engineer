FLOWS["ai-projects/support-agent"] = {
  "title": "Support agent prototype",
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
      "label": "Retrieve",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Propose",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Escalate",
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
          "note": "Identify the request type and required information."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Retrieve",
          "note": "Look up approved support articles."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Propose",
          "note": "Draft an answer or propose an authorized action."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Escalate",
          "note": "Send uncertain or sensitive cases to a human reviewer."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Do not let the model issue refunds without authorization.",
          "kind": "warn"
        }
      ]
    }
  ]
};
