FLOWS["ollama/ollama-api"] = {
  "title": "Ollama HTTP API",
  "nodes": [
    {
      "id": "n0",
      "label": "Start",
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
      "label": "Read",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Handle",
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
          "label": "Start",
          "note": "Ensure the local Ollama service is running on the intended host."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Request",
          "note": "POST a model name and messages to the chat endpoint."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Read",
          "note": "Handle streamed JSON objects or request a single response with stream false.",
          "code": "import json\nimport urllib.request\npayload = json.dumps({'model': 'llama3.2', 'messages': [{'role': 'user', 'content': 'Explain a vector in one sentence.'}], 'stream': False}).encode()\nrequest = urllib.request.Request('http://localhost:11434/api/chat', data=payload, headers={'Content-Type': 'application/json'})\nwith urllib.request.urlopen(request, timeout=120) as response:\n    print(json.load(response)['message']['content'])",
          "lang": "python"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Handle",
          "note": "Check errors and timeouts before displaying content."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Do not expose the local service publicly without access controls.",
          "kind": "warn"
        }
      ]
    }
  ]
};
