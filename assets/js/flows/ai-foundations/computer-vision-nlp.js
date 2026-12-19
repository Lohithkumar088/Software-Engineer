FLOWS["ai-foundations/computer-vision-nlp"] = {
  "title": "Vision and language tasks",
  "nodes": [
    {
      "id": "n0",
      "label": "Input",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Task",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Model",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Evaluate",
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
          "label": "Input",
          "note": "Represent images as pixels and text as tokens."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Task",
          "note": "Choose classification, detection or generation based on the output."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Model",
          "note": "Use a suitable encoder or pretrained model."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Evaluate",
          "note": "Inspect errors on representative examples from the intended setting."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A classifier label does not provide object locations.",
          "kind": "warn"
        }
      ]
    }
  ]
};
