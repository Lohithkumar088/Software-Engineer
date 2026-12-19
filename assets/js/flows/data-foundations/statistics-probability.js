FLOWS["data-foundations/statistics-probability"] = {
  "title": "Probability fundamentals",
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
      "label": "Condition",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Update",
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
          "label": "Define",
          "note": "Identify events and estimate their probabilities."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Condition",
          "note": "Compute conditional probability within the relevant subset."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Update",
          "note": "Use Bayes rule to update a prior with evidence."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Interpret",
          "note": "Check assumptions and compare estimates against observations."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A probability estimate depends on the population and evidence.",
          "kind": "warn"
        }
      ]
    }
  ]
};
