FLOWS["llms/llm-training"] = {
  "title": "LLM training and alignment",
  "nodes": [
    {
      "id": "n0",
      "label": "Pretrain",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Instruct",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Align",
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
          "label": "Pretrain",
          "note": "Learn next token prediction from large text collections."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Instruct",
          "note": "Train on examples of instructions and desired responses."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Align",
          "note": "Use preference data with methods such as supervised tuning or preference optimization."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Evaluate",
          "note": "Measure capabilities and unwanted behavior on held out tasks."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Training data can contain errors and biases.",
          "kind": "warn"
        }
      ]
    }
  ]
};
