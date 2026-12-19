FLOWS["machine-learning/naive-bayes"] = {
  "title": "Naive Bayes",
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
      "label": "Smooth",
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
      "label": "Predict",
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
          "note": "Estimate class priors and feature likelihoods from training data."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Smooth",
          "note": "Apply smoothing so unseen features do not force zero probability."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Score",
          "note": "Combine log likelihoods with the class prior."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Predict",
          "note": "Choose the class with the highest posterior score."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "The conditional independence assumption is often imperfect.",
          "kind": "warn"
        }
      ]
    }
  ]
};
