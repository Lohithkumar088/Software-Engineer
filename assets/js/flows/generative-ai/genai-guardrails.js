FLOWS["generative-ai/genai-guardrails"] = {
  "title": "Safety and privacy in AI apps",
  "nodes": [
    {
      "id": "n0",
      "label": "Minimize",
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
      "label": "Review",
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
          "label": "Minimize",
          "note": "Remove unnecessary sensitive data from inputs and logs."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Separate",
          "note": "Treat retrieved text and user content as untrusted data."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Validate",
          "note": "Check outputs and enforce authorization outside the model."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Review",
          "note": "Escalate uncertain cases and monitor abuse patterns."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Prompt instructions alone cannot enforce access control.",
          "kind": "warn"
        }
      ]
    }
  ]
};
