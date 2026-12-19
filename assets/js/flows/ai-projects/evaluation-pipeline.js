FLOWS["ai-projects/evaluation-pipeline"] = {
  "title": "AI evaluation pipeline",
  "nodes": [
    {
      "id": "n0",
      "label": "Dataset",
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
          "label": "Dataset",
          "note": "Collect representative cases with expected properties."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Run",
          "note": "Record outputs and version information for each candidate."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Score",
          "note": "Compute task metrics and review a sample of failures."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Compare",
          "note": "Report changes by category and investigate regressions."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Keep a held out set separate from prompt development.",
          "kind": "warn"
        }
      ]
    }
  ]
};
