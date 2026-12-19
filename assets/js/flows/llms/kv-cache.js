FLOWS["llms/kv-cache"] = {
  "title": "Key value cache",
  "nodes": [
    {
      "id": "n0",
      "label": "Prefill",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Store",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Decode",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Release",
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
          "label": "Prefill",
          "note": "Compute keys and values for the prompt at each attention layer."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Store",
          "note": "Keep the cached tensors for earlier token positions."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Decode",
          "note": "Compute the next token using cached state plus the new position."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Release",
          "note": "Free cache memory when the request ends."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Cache size grows with sequence length and concurrent requests.",
          "kind": "warn"
        }
      ]
    }
  ]
};
