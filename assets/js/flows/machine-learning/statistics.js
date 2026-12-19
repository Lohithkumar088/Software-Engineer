FLOWS["machine-learning/statistics"] = {
  "title": "Statistics for ML",
  "nodes": [
    {
      "id": "n0",
      "label": "Summarize",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Estimate",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Uncertainty",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Interpret",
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
          "label": "Summarize",
          "note": "Compute the mean, median and spread of a sample."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Estimate",
          "note": "Use a sample to estimate a population parameter."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Uncertainty",
          "note": "Use a confidence interval to express sampling uncertainty."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Interpret",
          "note": "Check assumptions and distinguish correlation from causation."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A confidence interval is not the range containing most observations.",
          "kind": "warn"
        }
      ]
    }
  ]
};
