FLOWS["deep-learning/transformers"] = {
  "title": "Transformer architecture",
  "nodes": [
    {
      "id": "n0",
      "label": "Embed",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Attend",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Feed forward",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Predict",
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
          "label": "Embed",
          "note": "Map tokens to vectors and include positional information."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Attend",
          "note": "Use multihead attention to mix information across allowed positions."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Feed forward",
          "note": "Apply the positionwise network with residual connections and normalization."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Predict",
          "note": "Project the final representation to vocabulary logits for next token training."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Decoder masks prevent access to future tokens during training.",
          "kind": "warn"
        }
      ]
    }
  ]
};
