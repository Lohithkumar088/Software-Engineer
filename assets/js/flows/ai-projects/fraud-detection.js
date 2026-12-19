FLOWS["ai-projects/fraud-detection"] = {
  "title": "Credit card fraud detection",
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
      "label": "Train",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Tune",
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
          "label": "Prepare",
          "note": "Split transactions chronologically and inspect class imbalance."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Train",
          "note": "Fit a simple classifier using only available transaction features."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Tune",
          "note": "Choose a threshold on validation data using review capacity.",
          "code": "from sklearn.metrics import precision_score, recall_score\nactual = [0, 0, 1, 0, 1, 0]\nalerts = [0, 1, 1, 0, 0, 0]\nprint('precision', precision_score(actual, alerts))\nprint('recall', recall_score(actual, alerts))",
          "lang": "python"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Evaluate",
          "note": "Report precision, recall and cost on the held out period."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Random splits can leak future transaction patterns.",
          "kind": "warn"
        }
      ]
    }
  ]
};
