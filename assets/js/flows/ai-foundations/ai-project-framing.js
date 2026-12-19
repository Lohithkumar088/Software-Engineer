FLOWS["ai-foundations/ai-project-framing"] = {
  "title": "Framing an AI project",
  "nodes": [
    {
      "id": "n0",
      "label": "Problem",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Baseline",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Metric",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Experiment",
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
          "label": "Problem",
          "note": "Describe the decision and who uses the result."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Baseline",
          "note": "Measure the current manual or simple automated approach."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Metric",
          "note": "Choose a metric tied to real costs and constraints."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Experiment",
          "note": "Set an evaluation plan and a stopping rule."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Do not optimize a metric that rewards the wrong behavior.",
          "kind": "warn"
        }
      ]
    }
  ]
};
