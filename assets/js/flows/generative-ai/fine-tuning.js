FLOWS["generative-ai/fine-tuning"] = {
  "title": "Fine tuning and LoRA",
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
      "label": "Adapt",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Evaluate",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Deploy",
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
          "note": "Create representative input output pairs and split by source."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Adapt",
          "note": "Train on examples, optionally updating low rank adapter weights."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Evaluate",
          "note": "Compare against the base model and a prompt baseline."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Deploy",
          "note": "Version the adapter and test compatibility with its base model."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Fine tuning is not a substitute for retrieving frequently changing facts.",
          "kind": "warn"
        }
      ]
    }
  ]
};
