FLOWS["local-models/model-selection"] = {
  "title": "Choosing a local model",
  "nodes": [
    {
      "id": "n0",
      "label": "Define",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Check",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Measure",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Choose",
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
          "label": "Define",
          "note": "List the task, context length and acceptable latency."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Check",
          "note": "Review model license, supported languages and hardware needs."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Measure",
          "note": "Run representative prompts on the target device."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Choose",
          "note": "Compare quality and resource use with a simpler baseline."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A larger model is not always better for a narrow task.",
          "kind": "warn"
        }
      ]
    }
  ]
};
