FLOWS["local-models"] = {
  "title": "Local Models",
  "nodes": [
    {
      "id": "n0",
      "label": "Choosing a local model",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Memory and hardware …",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Model formats and ru…",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Quantization on loca…",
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
          "label": "Choosing a local model",
          "note": "Select a model using task quality, license and hardware constraints."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Memory and hardware planning",
          "note": "Estimate whether weights and context fit in available memory."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Model formats and runtimes",
          "note": "Understand model artifacts and runtime compatibility."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Quantization on local devices",
          "note": "Compare precision options on a constrained device."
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
