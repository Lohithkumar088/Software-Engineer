FLOWS["machine-learning/linear-regression"] = {
  "title": "Linear regression",
  "nodes": [
    {
      "id": "n0",
      "label": "Predict",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Measure",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Fit",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Review",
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
          "label": "Predict",
          "note": "Combine feature values with coefficients and an intercept."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Measure",
          "note": "Compute residuals between predictions and observed prices."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Fit",
          "note": "Choose coefficients that minimize squared residuals.",
          "code": "from sklearn.linear_model import LinearRegression\nX = [[50], [75], [100]]\ny = [150, 210, 260]\nmodel = LinearRegression().fit(X, y)\nprint(model.predict([[80]]))",
          "lang": "python"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Review",
          "note": "Inspect residuals and report held out MAE or RMSE."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Outliers can dominate squared error.",
          "kind": "warn"
        }
      ]
    }
  ]
};
