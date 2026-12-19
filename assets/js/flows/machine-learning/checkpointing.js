FLOWS["machine-learning/checkpointing"] = {
  "title": "Training checkpoints",
  "nodes": [
    {
      "id": "n0",
      "label": "Save",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Store",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Restore",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Verify",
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
          "label": "Save",
          "note": "Record weights, optimizer state, step and relevant random state."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Store",
          "note": "Write a versioned checkpoint to durable storage."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Restore",
          "note": "Load compatible state and resume at the recorded step."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Verify",
          "note": "Compare resumed metrics and retain a known good checkpoint."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Weights alone may not restore the optimizer's progress.",
          "kind": "warn"
        }
      ]
    }
  ]
};
