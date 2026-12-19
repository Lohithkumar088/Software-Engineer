FLOWS["local-models/local-privacy"] = {
  "title": "Private local deployment",
  "nodes": [
    {
      "id": "n0",
      "label": "Bind",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Restrict",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Minimize",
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
          "label": "Bind",
          "note": "Bind the service to a trusted interface where possible."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Restrict",
          "note": "Use authentication and network controls for remote access."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Minimize",
          "note": "Avoid storing sensitive prompts and restrict log access."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Review",
          "note": "Update runtimes and model artifacts through a controlled process."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A local model can still leak data through logs or exposed endpoints.",
          "kind": "warn"
        }
      ]
    }
  ]
};
