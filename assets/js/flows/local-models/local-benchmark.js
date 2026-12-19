FLOWS["local-models/local-benchmark"] = {
  "title": "Benchmarking local models",
  "nodes": [
    {
      "id": "n0",
      "label": "Prepare",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Run",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Score",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Report",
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
          "label": "Prepare",
          "note": "Select representative prompts and record the hardware configuration."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Run",
          "note": "Warm up each model and repeat measurements with fixed settings."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Score",
          "note": "Record task quality, latency, throughput and peak memory."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Report",
          "note": "Compare results and note context size and runtime versions."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A single short prompt is not a reliable benchmark.",
          "kind": "warn"
        }
      ]
    }
  ]
};
