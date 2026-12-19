FLOWS["local-models/local-quantization"] = {
  "title": "Quantization on local devices",
  "nodes": [
    {
      "id": "n0",
      "label": "Baseline",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Select",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Run",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Compare",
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
          "label": "Baseline",
          "note": "Measure quality and speed for a reference precision."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Select",
          "note": "Choose a supported quantized format and bit width."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Run",
          "note": "Repeat the same evaluation with fixed prompts and settings."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Compare",
          "note": "Inspect quality, memory and speed together."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Quantization speed depends on runtime and hardware support.",
          "kind": "warn"
        }
      ]
    }
  ]
};
