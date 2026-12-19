FLOWS["llms/quantization"] = {
  "title": "Model quantization",
  "nodes": [
    {
      "id": "n0",
      "label": "Start",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Quantize",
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
          "label": "Start",
          "note": "Choose a base model and a representative evaluation set."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Quantize",
          "note": "Represent weights with fewer bits using a suitable method."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Run",
          "note": "Load the quantized artifact on supported hardware."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Compare",
          "note": "Measure memory, speed and task quality against the original."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Lower precision can reduce accuracy and not every device runs it faster.",
          "kind": "warn"
        }
      ]
    }
  ]
};
