FLOWS["ai-foundations/ai-architecture"] = {
  "title": "AI system architecture",
  "nodes": [
    {
      "id": "n0",
      "label": "Ingest",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Train",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Serve",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Observe",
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
          "label": "Ingest",
          "note": "Collect and validate data with clear access rules."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Train",
          "note": "Build and evaluate a model against a baseline."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Serve",
          "note": "Expose predictions through a versioned interface."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Observe",
          "note": "Monitor quality, latency and failure rates in production."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A good offline score does not guarantee production value.",
          "kind": "warn"
        }
      ]
    }
  ]
};
