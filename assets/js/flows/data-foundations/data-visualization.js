FLOWS["data-foundations/data-visualization"] = {
  "title": "Exploratory data analysis",
  "nodes": [
    {
      "id": "n0",
      "label": "Profile",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Plot",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Compare",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Document",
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
          "label": "Profile",
          "note": "Inspect ranges, missingness and category counts."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Plot",
          "note": "Use histograms and box plots for numerical features."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Compare",
          "note": "Plot relationships and examine groups separately."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Document",
          "note": "Record hypotheses and verify them on new data."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A visual association does not establish causation.",
          "kind": "warn"
        }
      ]
    }
  ]
};
