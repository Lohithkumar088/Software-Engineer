FLOWS["generative-ai/structured-output"] = {
  "title": "Structured outputs",
  "nodes": [
    {
      "id": "n0",
      "label": "Schema",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Request",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Validate",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Handle",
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
          "label": "Schema",
          "note": "Define required fields and acceptable values."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Request",
          "note": "Ask the model for output matching the schema using supported features."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Validate",
          "note": "Parse and validate the result in application code.",
          "code": "import json\nraw = '{\"priority\": \"high\"}'\nobj = json.loads(raw)\nif obj.get('priority') not in {'low', 'medium', 'high'}:\n    raise ValueError('Invalid priority')\nprint(obj['priority'])",
          "lang": "python"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Handle",
          "note": "Retry within limits or return a clear failure."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Valid JSON can still contain incorrect field values.",
          "kind": "warn"
        }
      ]
    }
  ]
};
