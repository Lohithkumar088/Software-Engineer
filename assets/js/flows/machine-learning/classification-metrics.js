FLOWS["machine-learning/classification-metrics"] = {
  "title": "Classification metrics",
  "nodes": [
    {
      "id": "n0",
      "label": "Count",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Precision",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Recall",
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
          "label": "Count",
          "note": "Count true positives, false positives, true negatives and false negatives."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Precision",
          "note": "Divide true positives by all predicted positives."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Recall",
          "note": "Divide true positives by all actual positives.",
          "code": "from sklearn.metrics import confusion_matrix, precision_score, recall_score\ny = [1, 0, 1, 0, 0]\npred = [1, 1, 0, 0, 0]\nprint(confusion_matrix(y, pred))\nprint(precision_score(y, pred), recall_score(y, pred))",
          "lang": "python"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Compare",
          "note": "Use precision, recall and threshold curves to reflect error costs."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "ROC AUC can obscure practical precision on rare events.",
          "kind": "warn"
        }
      ]
    }
  ]
};
