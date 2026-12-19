FLOWS["ollama/ollama-cli"] = {
  "title": "Ollama CLI workflow",
  "nodes": [
    {
      "id": "n0",
      "label": "List",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Pull",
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
      "label": "Manage",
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
          "label": "List",
          "note": "Use ollama list to inspect installed models."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Pull",
          "note": "Use ollama pull with a chosen model tag to download it."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Run",
          "note": "Use ollama run with that tag to start a conversation.",
          "code": "ollama pull llama3.2\nollama list\nollama run llama3.2",
          "lang": "bash"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Manage",
          "note": "Use ollama show for details and ollama rm to remove a model."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Check the model name and tag before removing it.",
          "kind": "warn"
        }
      ]
    }
  ]
};
