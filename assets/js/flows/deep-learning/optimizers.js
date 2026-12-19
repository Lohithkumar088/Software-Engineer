FLOWS["deep-learning/optimizers"] = {
  "title": "Training and optimization",
  "nodes": [
    {
      "id": "n0",
      "label": "Batch",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Differentiate",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Update",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Validate",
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
          "label": "Batch",
          "note": "Compute a loss on a minibatch of examples."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Differentiate",
          "note": "Calculate gradients for the batch."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Update",
          "note": "SGD or Adam uses gradients to update weights."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Validate",
          "note": "Track validation loss and adjust the learning rate or stop."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A lower training loss can coincide with worse validation loss.",
          "kind": "warn"
        }
      ]
    }
  ]
};
