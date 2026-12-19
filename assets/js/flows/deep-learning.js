FLOWS["deep-learning"] = {
  "title": "Deep Learning",
  "nodes": [
    {
      "id": "n0",
      "label": "Neural networks",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Backpropagation",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Training and optimiz…",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Convolutional networks",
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
          "label": "Neural networks",
          "note": "Follow a forward pass through a small network."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Backpropagation",
          "note": "Understand how gradients update network weights."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Training and optimization",
          "note": "Compare learning rates, batches and optimizers."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Convolutional networks",
          "note": "See how filters detect spatial patterns in images."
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
