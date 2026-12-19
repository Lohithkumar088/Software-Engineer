FLOWS["ollama/ollama-troubleshooting"] = {
  "title": "Local runtime troubleshooting",
  "nodes": [
    {
      "id": "n0",
      "label": "Service",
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
      "label": "Resources",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Measure",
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
          "label": "Service",
          "note": "Check that the Ollama service is running and reachable."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Model",
          "note": "Confirm the exact model tag is installed."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Resources",
          "note": "Inspect memory availability and reduce model size or context when necessary."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Measure",
          "note": "Compare prompt speed and output after each change."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A slow response can come from memory pressure rather than network latency.",
          "kind": "warn"
        }
      ]
    }
  ]
};
