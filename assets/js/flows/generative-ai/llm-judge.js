FLOWS["generative-ai/llm-judge"] = {
  "title": "Model based evaluation",
  "nodes": [
    {
      "id": "n0",
      "label": "Define",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Judge",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Calibrate",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Inspect",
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
          "label": "Define",
          "note": "Specify criteria and examples for each score."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Judge",
          "note": "Ask the evaluator to score candidate outputs against evidence."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Calibrate",
          "note": "Compare judgments with human labels on a sample."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Inspect",
          "note": "Track disagreement and evaluate changes on held out cases."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A judge can prefer verbosity or its own model's style.",
          "kind": "warn"
        }
      ]
    }
  ]
};
