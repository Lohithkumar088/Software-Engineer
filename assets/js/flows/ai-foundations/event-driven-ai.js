FLOWS["ai-foundations/event-driven-ai"] = {
  "title": "Event driven AI",
  "nodes": [
    {
      "id": "n0",
      "label": "Event",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Queue",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Predict",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Handle",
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
          "label": "Event",
          "note": "An order event arrives with a stable event ID."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Queue",
          "note": "Validate and enqueue the event for a worker."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Predict",
          "note": "Run the model and publish a scored result."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Handle",
          "note": "Deduplicate retries and send failed events to a review queue."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A repeated event can cause duplicate side effects.",
          "kind": "warn"
        }
      ]
    }
  ]
};
