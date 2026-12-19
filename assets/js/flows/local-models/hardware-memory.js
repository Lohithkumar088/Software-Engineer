FLOWS["local-models/hardware-memory"] = {
  "title": "Memory and hardware planning",
  "nodes": [
    {
      "id": "n0",
      "label": "Weights",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Cache",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Place",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Measure",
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
          "label": "Weights",
          "note": "Estimate raw weight storage from parameter count and bits per weight."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Cache",
          "note": "Allow additional memory for attention cache and runtime buffers."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Place",
          "note": "Choose CPU, GPU or supported unified memory placement.",
          "code": "parameters = 7_000_000_000\nfor bits in [16, 8, 4]:\n    print(bits, round(parameters * bits / 8 / 1e9, 2), 'GB')",
          "lang": "python"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Measure",
          "note": "Observe peak memory under realistic context lengths."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "File size alone is not the full runtime memory requirement.",
          "kind": "warn"
        }
      ]
    }
  ]
};
