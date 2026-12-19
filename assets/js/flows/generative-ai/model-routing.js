FLOWS["generative-ai/model-routing"] = {
  "title": "Model routing",
  "nodes": [
    {
      "id": "n0",
      "label": "Inspect",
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
      "label": "Evaluate",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Fallback",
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
          "label": "Inspect",
          "note": "Classify a request by task, sensitivity and complexity."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Route",
          "note": "Choose an eligible model using explicit routing rules."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Evaluate",
          "note": "Measure quality and cost for each route on representative cases."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Fallback",
          "note": "Use a permitted fallback or return a clear failure."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A cheaper route may fail on difficult examples.",
          "kind": "warn"
        }
      ]
    }
  ]
};
