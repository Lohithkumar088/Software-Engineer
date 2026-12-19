FLOWS["ai-projects"] = {
  "title": "AI Project Lab",
  "nodes": [
    {
      "id": "n0",
      "label": "Credit card fraud de…",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Price prediction",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Customer segmentation",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Document assistant",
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
          "label": "Credit card fraud detection",
          "note": "Build a model for a rare event while controlling false alerts."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Price prediction",
          "note": "Build a reproducible regression baseline."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Customer segmentation",
          "note": "Explore customer groups using behavioral features."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Document assistant",
          "note": "Build a local question answering pipeline over documents."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Work through the foundations before attempting the advanced lessons.",
          "kind": "warn"
        }
      ]
    }
  ]
};
