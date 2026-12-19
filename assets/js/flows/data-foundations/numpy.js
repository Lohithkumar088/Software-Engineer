FLOWS["data-foundations/numpy"] = {
  "title": "NumPy and arrays",
  "nodes": [
    {
      "id": "n0",
      "label": "Create",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Shape",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Compute",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Reduce",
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
          "label": "Create",
          "note": "Create arrays with explicit dimensions and numeric types."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Shape",
          "note": "Inspect shape and align axes before combining arrays."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Compute",
          "note": "Use broadcasting and vectorized operations for elementwise work.",
          "code": "import numpy as np\nX = np.array([[1., 2.], [3., 4.]])\nmean = X.mean(axis=0)\nprint(X.shape, mean.shape)\nprint(X - mean)",
          "lang": "python"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Reduce",
          "note": "Aggregate along a chosen axis and inspect the result."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Broadcasting can silently produce an unintended shape.",
          "kind": "warn"
        }
      ]
    }
  ]
};
