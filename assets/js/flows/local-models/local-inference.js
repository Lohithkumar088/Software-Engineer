FLOWS["local-models/local-inference"] = {
  "title": "Local inference settings",
  "nodes": [
    {
      "id": "n0",
      "label": "Budget",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Generate",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Observe",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Tune",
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
          "label": "Budget",
          "note": "Set a context limit that leaves memory for generation."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Generate",
          "note": "Choose output token limits and sampling settings."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Observe",
          "note": "Measure time to first token and tokens per second."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Tune",
          "note": "Change one setting at a time and evaluate output quality."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Increasing context length can sharply increase memory use.",
          "kind": "warn"
        }
      ]
    }
  ]
};
