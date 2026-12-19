FLOWS["llms/decoding"] = {
  "title": "Decoding strategies",
  "nodes": [
    {
      "id": "n0",
      "label": "Score",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Choose",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Draft",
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
          "label": "Score",
          "note": "Compute next token logits for the current context."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Choose",
          "note": "Greedy decoding selects the highest score while sampling draws from a distribution."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Draft",
          "note": "A speculative decoder proposes tokens with a smaller draft model."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Verify",
          "note": "The target model verifies proposals using a compatible acceptance rule."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Speculation only helps when enough draft tokens are accepted.",
          "kind": "warn"
        }
      ]
    }
  ]
};
