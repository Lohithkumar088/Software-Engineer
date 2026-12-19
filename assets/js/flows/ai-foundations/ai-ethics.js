FLOWS["ai-foundations/ai-ethics"] = {
  "title": "Responsible AI",
  "nodes": [
    {
      "id": "n0",
      "label": "Scope",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Measure",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Mitigate",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Monitor",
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
          "label": "Scope",
          "note": "Define the affected users and the decision being automated."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Measure",
          "note": "Compare errors across relevant groups using appropriate data."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Mitigate",
          "note": "Improve data coverage and add human review for uncertain cases."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Monitor",
          "note": "Track changes and provide a way to appeal decisions."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Aggregate accuracy can conceal unequal error rates.",
          "kind": "warn"
        }
      ]
    }
  ]
};
