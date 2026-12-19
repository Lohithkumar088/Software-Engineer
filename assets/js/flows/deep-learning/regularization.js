FLOWS["deep-learning/regularization"] = {
  "title": "Regularization and generalization",
  "nodes": [
    {
      "id": "n0",
      "label": "Observe",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Regularize",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Augment",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Select",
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
          "label": "Observe",
          "note": "Compare training and validation losses across epochs."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Regularize",
          "note": "Apply weight decay or dropout during training."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Augment",
          "note": "Create plausible training variations that preserve labels."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Select",
          "note": "Use validation results for early stopping and evaluate once on test data."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Data augmentation can change the label if applied carelessly.",
          "kind": "warn"
        }
      ]
    }
  ]
};
