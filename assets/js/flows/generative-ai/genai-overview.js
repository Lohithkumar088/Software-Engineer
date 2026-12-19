FLOWS["generative-ai/genai-overview"] = {
  "title": "Generative AI fundamentals",
  "nodes": [
    {
      "id": "n0",
      "label": "Input",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Model",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Sample",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Review",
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
          "label": "Input",
          "note": "Provide a prompt or other conditioning input."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Model",
          "note": "The model estimates a distribution over possible outputs."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Sample",
          "note": "Select output tokens or other generated elements iteratively."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Review",
          "note": "Validate the result for accuracy and fitness for use."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Fluent output can still contain invented facts.",
          "kind": "warn"
        }
      ]
    }
  ]
};
