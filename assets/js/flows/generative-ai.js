FLOWS["generative-ai"] = {
  "title": "Generative AI",
  "nodes": [
    {
      "id": "n0",
      "label": "Generative AI fundam…",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Prompt design",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Generation settings",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Structured outputs",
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
          "label": "Generative AI fundamentals",
          "note": "Understand generation and how it differs from prediction."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Prompt design",
          "note": "Structure a task with context, examples and a clear output format."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Generation settings",
          "note": "Explore temperature and sampling controls."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Structured outputs",
          "note": "Turn model responses into validated application data."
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
