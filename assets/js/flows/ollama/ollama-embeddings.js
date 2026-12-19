FLOWS["ollama/ollama-embeddings"] = {
  "title": "Local embeddings with Ollama",
  "nodes": [
    {
      "id": "n0",
      "label": "Select",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Request",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Index",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Query",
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
          "label": "Select",
          "note": "Choose an embedding model suited to the language and task."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Request",
          "note": "Send input text to the local embed endpoint."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Index",
          "note": "Store vectors with document IDs in a separate index.",
          "code": "import json\nimport urllib.request\ndata = json.dumps({'model': 'nomic-embed-text', 'input': ['Vector search']}).encode()\nreq = urllib.request.Request('http://localhost:11434/api/embed', data=data, headers={'Content-Type': 'application/json'})\nwith urllib.request.urlopen(req, timeout=120) as response:\n    print(len(json.load(response)['embeddings'][0]))",
          "lang": "python"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Query",
          "note": "Embed queries with the same model and compare vectors."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Do not mix vectors from incompatible embedding models.",
          "kind": "warn"
        }
      ]
    }
  ]
};
