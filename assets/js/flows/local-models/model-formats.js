FLOWS["local-models/model-formats"] = {
  "title": "Model formats and runtimes",
  "nodes": [
    {
      "id": "n0",
      "label": "Inspect",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Match",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Load",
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
          "label": "Inspect",
          "note": "Identify the architecture, tokenizer and artifact format."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Match",
          "note": "Choose a runtime that supports the architecture and format."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Load",
          "note": "Load the model and confirm its tokenizer and prompt template."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Verify",
          "note": "Run a known prompt and inspect output and resource use."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A file extension alone does not guarantee runtime compatibility.",
          "kind": "warn"
        }
      ]
    }
  ]
};
