FLOWS["ollama"] = {
  "title": "Ollama",
  "nodes": [
    {
      "id": "n0",
      "label": "Ollama fundamentals",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Ollama CLI workflow",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Ollama HTTP API",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Modelfiles and setti…",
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
          "label": "Ollama fundamentals",
          "note": "Understand the local runtime and its model library."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Ollama CLI workflow",
          "note": "Use the command line to manage local models."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Ollama HTTP API",
          "note": "Send a local chat request and handle its response."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Modelfiles and settings",
          "note": "Customize a local model configuration reproducibly."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Work through the foundations before attempting the advanced lessons.",
          "kind": "warn"
        }
      ]
    }
  ]
};
