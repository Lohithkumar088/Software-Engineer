FLOWS["local-models/local-adaptation"] = {
  "title": "Adapting open models",
  "nodes": [
    {
      "id": "n0",
      "label": "Diagnose",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Try",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Adapt",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Evaluate",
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
          "label": "Diagnose",
          "note": "Identify whether the gap is missing knowledge or behavior."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Try",
          "note": "Start with prompt changes or retrieval for changing facts."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Adapt",
          "note": "Consider a compatible adapter trained on curated examples for stable behavior."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Evaluate",
          "note": "Compare against the base model on held out tasks."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Check base model and adapter compatibility before deployment.",
          "kind": "warn"
        }
      ]
    }
  ]
};
