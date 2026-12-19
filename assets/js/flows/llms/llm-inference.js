FLOWS["llms/llm-inference"] = {
  "title": "Autoregressive inference",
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
      "label": "Predict",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Cache",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Stop",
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
          "note": "Process prompt tokens and compute attention keys and values."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Predict",
          "note": "Read logits for the next token."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Cache",
          "note": "Reuse stored keys and values as each new token is generated."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Stop",
          "note": "End on a stop token or the generation limit."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Long contexts increase cache memory and prefill cost.",
          "kind": "warn"
        }
      ]
    }
  ]
};
