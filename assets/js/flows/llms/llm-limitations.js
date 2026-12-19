FLOWS["llms/llm-limitations"] = {
  "title": "LLM limitations",
  "nodes": [
    {
      "id": "n0",
      "label": "Ask",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Generate",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Verify",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Improve",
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
          "label": "Ask",
          "note": "Define a question with an independently verifiable answer."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Generate",
          "note": "Observe a response generated from model context."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Verify",
          "note": "Check claims against trusted sources or executable checks."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Improve",
          "note": "Add retrieval, constraints or human review where needed."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A confident answer is not evidence that a claim is true.",
          "kind": "warn"
        }
      ]
    }
  ]
};
