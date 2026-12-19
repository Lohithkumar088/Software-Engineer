FLOWS["ai-foundations/ai-overview"] = {
  "title": "AI fundamentals",
  "nodes": [
    {
      "id": "n0",
      "label": "Goal",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Representation",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Decision",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Feedback",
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
          "label": "Goal",
          "note": "A spam filter needs to identify unwanted messages."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Representation",
          "note": "Turn message text and metadata into signals a system can process."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Decision",
          "note": "Rules or a trained model assign a spam score."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Feedback",
          "note": "Review errors and update rules or training data."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A rule based system can be AI without learning from data.",
          "kind": "warn"
        }
      ]
    }
  ]
};
