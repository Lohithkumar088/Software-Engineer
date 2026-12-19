FLOWS["ai-foundations/knowledge-reasoning"] = {
  "title": "Knowledge and reasoning",
  "nodes": [
    {
      "id": "n0",
      "label": "Facts",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Rules",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Infer",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Check",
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
          "label": "Facts",
          "note": "Store entities such as users, products and their relationships."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Rules",
          "note": "Define a rule linking a purchase to a customer relationship."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Infer",
          "note": "Apply the rule to matching facts to derive a new fact."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Check",
          "note": "Track the supporting facts and resolve contradictions."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Missing facts are not necessarily false facts.",
          "kind": "warn"
        }
      ]
    }
  ]
};
