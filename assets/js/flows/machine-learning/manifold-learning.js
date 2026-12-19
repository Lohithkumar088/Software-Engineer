FLOWS["machine-learning/manifold-learning"] = {
  "title": "t-SNE and UMAP",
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
      "label": "Embed",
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
      "label": "Interpret",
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
          "note": "Scale features and select a representative sample."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Embed",
          "note": "Use t-SNE or UMAP to map neighbors into a lower dimensional space."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Compare",
          "note": "Vary neighborhood settings and random seeds."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Interpret",
          "note": "Inspect local patterns alongside original features."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Distances between distant clusters may not be meaningful.",
          "kind": "warn"
        }
      ]
    }
  ]
};
