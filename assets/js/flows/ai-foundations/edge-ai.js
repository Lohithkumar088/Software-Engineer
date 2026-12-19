FLOWS["ai-foundations/edge-ai"] = {
  "title": "Edge AI",
  "nodes": [
    {
      "id": "n0",
      "label": "Prepare",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Package",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Infer",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Update",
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
          "label": "Prepare",
          "note": "Select a model that fits the device's memory and power budget."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Package",
          "note": "Convert it to a supported runtime format."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Infer",
          "note": "Process sensor input locally and handle device failures."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Update",
          "note": "Distribute signed model versions and monitor performance."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Device constraints can differ greatly from development hardware.",
          "kind": "warn"
        }
      ]
    }
  ]
};
