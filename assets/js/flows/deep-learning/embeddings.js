FLOWS["deep-learning/embeddings"] = {
  "title": "Representation learning",
  "nodes": [
    {
      "id": "n0",
      "label": "Encode",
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
      "label": "Compare",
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
          "label": "Encode",
          "note": "Map text or items into a shared vector space."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Train",
          "note": "Optimize an objective that brings related pairs closer."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Compare",
          "note": "Measure similarity using a metric appropriate to the embedding model."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Evaluate",
          "note": "Check nearest neighbors against labeled examples."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Embedding similarity is not factual equivalence.",
          "kind": "warn"
        }
      ]
    }
  ]
};
