FLOWS["ai-projects/price-prediction"] = {
  "title": "Price prediction",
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
      "label": "Fit",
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
          "note": "Define the target and remove fields unavailable at prediction time."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Fit",
          "note": "Train a median baseline and a regression pipeline."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Compare",
          "note": "Measure MAE on validation data and inspect residuals."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Report",
          "note": "Evaluate on held out examples and document limitations."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Listing price may differ from the final sale price.",
          "kind": "warn"
        }
      ]
    }
  ]
};
