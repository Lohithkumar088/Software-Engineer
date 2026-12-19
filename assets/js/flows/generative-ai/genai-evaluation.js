FLOWS["generative-ai/genai-evaluation"] = {
  "title": "Evaluating generative systems",
  "nodes": [
    {
      "id": "n0",
      "label": "Dataset",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Rubric",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Score",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Track",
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
          "label": "Dataset",
          "note": "Collect representative prompts with expected behavior."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Rubric",
          "note": "Define correctness, relevance and safety criteria."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Score",
          "note": "Use human review and task metrics on held out cases."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Track",
          "note": "Compare versions and investigate regressions by category."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "An automated judge may favor particular styles or model outputs.",
          "kind": "warn"
        }
      ]
    }
  ]
};
