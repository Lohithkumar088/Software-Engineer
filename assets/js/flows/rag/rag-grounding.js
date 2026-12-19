FLOWS["rag/rag-grounding"] = {
  "title": "Grounded answers and citations",
  "nodes": [
    {
      "id": "n0",
      "label": "Context",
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
      "label": "Abstain",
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
          "label": "Context",
          "note": "Attach source identifiers to retrieved passages."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Generate",
          "note": "Ask for an answer using the supplied evidence and source IDs."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Verify",
          "note": "Check whether claims are supported by the cited passages."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Abstain",
          "note": "Return an insufficient evidence response when support is missing."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A citation can be real while failing to support the claim.",
          "kind": "warn"
        }
      ]
    }
  ]
};
