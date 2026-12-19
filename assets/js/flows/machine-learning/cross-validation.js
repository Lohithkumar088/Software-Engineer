FLOWS["machine-learning/cross-validation"] = {
  "title": "Cross validation",
  "nodes": [
    {
      "id": "n0",
      "label": "Partition",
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
      "label": "Repeat",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Select",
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
          "label": "Partition",
          "note": "Divide training data into folds appropriate for the data structure."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Fit",
          "note": "Train on all but one fold and validate on the remaining fold."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Repeat",
          "note": "Rotate the validation fold and aggregate scores.",
          "code": "from sklearn.datasets import load_iris\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC\nfrom sklearn.model_selection import cross_val_score\nX, y = load_iris(return_X_y=True)\nprint(cross_val_score(make_pipeline(StandardScaler(), SVC()), X, y, cv=5))",
          "lang": "python"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Select",
          "note": "Choose settings before evaluating the final held out test set."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Random folds are unsuitable for many time series tasks.",
          "kind": "warn"
        }
      ]
    }
  ]
};
