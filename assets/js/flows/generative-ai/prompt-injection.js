FLOWS["generative-ai/prompt-injection"] = {
  "title": "Prompt injection defenses",
  "nodes": [
    {
      "id": "n0",
      "label": "Receive",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Separate",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Restrict",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Evaluate",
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
          "label": "Receive",
          "note": "Treat a retrieved page or user message as untrusted content."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Separate",
          "note": "Keep application instructions and data distinct in the prompt."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Restrict",
          "note": "Authorize tools and sensitive operations in application code."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Evaluate",
          "note": "Test adversarial inputs and review unexpected actions."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Delimiters alone do not make untrusted content safe.",
          "kind": "warn"
        }
      ]
    }
  ]
};
