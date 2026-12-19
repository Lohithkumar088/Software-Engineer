FLOWS["llms"] = {
  "title": "Large Language Models",
  "nodes": [
    {
      "id": "n0",
      "label": "Tokenization and con…",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "LLM training and ali…",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Autoregressive infer…",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Mixture of experts",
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
          "label": "Tokenization and context",
          "note": "Trace text into token IDs and understand context limits."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "LLM training and alignment",
          "note": "Separate pretraining, instruction tuning and preference optimization."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Autoregressive inference",
          "note": "Follow next token generation and the KV cache."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Mixture of experts",
          "note": "Understand sparse routing in an expert model."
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
