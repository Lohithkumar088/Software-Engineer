FLOWS["machine-learning/logistic-regression"] = {
  "title": "Logistic regression",
  "nodes": [
    {
      "id": "n0",
      "label": "Score",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Probability",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Train",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Decide",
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
          "label": "Score",
          "note": "Compute a weighted sum of input features."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Probability",
          "note": "Apply the sigmoid function to map the score to zero through one."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Train",
          "note": "Fit coefficients with a classification loss such as log loss.",
          "code": "from sklearn.linear_model import LogisticRegression\nmodel = LogisticRegression().fit([[1], [2], [5], [6]], [0, 0, 1, 1])\np = model.predict_proba([[3]])[0, 1]\nprint(p, int(p >= 0.4))",
          "lang": "python"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Decide",
          "note": "Choose a threshold using the cost of false positives and negatives."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A default threshold of 0.5 may be unsuitable for rare fraud.",
          "kind": "warn"
        }
      ]
    }
  ]
};
