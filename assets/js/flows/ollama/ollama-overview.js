FLOWS["ollama/ollama-overview"] = {
  "title": "Ollama fundamentals",
  "nodes": [
    {
      "id": "n0",
      "label": "Install",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Select",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Run",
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
          "label": "Install",
          "note": "Install Ollama for your operating system from its official distribution."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Select",
          "note": "Choose a compatible model based on memory and task needs."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Run",
          "note": "Pull the model and start an interactive session locally."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Inspect",
          "note": "List installed models and remove unused artifacts when needed."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Downloading model weights can require substantial disk space.",
          "kind": "warn"
        }
      ]
    }
  ]
};
