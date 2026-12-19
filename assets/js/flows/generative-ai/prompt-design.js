FLOWS["generative-ai/prompt-design"] = {
  "title": "Prompt design",
  "nodes": [
    {
      "id": "n0",
      "label": "Task",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Context",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Example",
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
          "label": "Task",
          "note": "State the desired transformation and audience."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Context",
          "note": "Supply relevant background and delimit untrusted input."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Example",
          "note": "Show a representative input and expected output when helpful."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Evaluate",
          "note": "Compare outputs on a small set of realistic cases."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A longer prompt is not necessarily a more reliable prompt.",
          "kind": "warn"
        }
      ]
    }
  ]
};
