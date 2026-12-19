FLOWS["deep-learning/attention"] = {
  "title": "Attention mechanism",
  "nodes": [
    {
      "id": "n0",
      "label": "Project",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Score",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Normalize",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Combine",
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
          "label": "Project",
          "note": "Map token representations into queries, keys and values."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Score",
          "note": "Compute scaled query key dot products and apply a causal mask if needed."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Normalize",
          "note": "Apply softmax over allowed key positions.",
          "code": "import numpy as np\nQ = K = np.array([[1., 0.], [0., 1.]])\nV = np.array([[2., 1.], [0., 3.]])\nscores = Q @ K.T / np.sqrt(Q.shape[-1])\nweights = np.exp(scores - scores.max(axis=-1, keepdims=True))\nweights /= weights.sum(axis=-1, keepdims=True)\nprint(weights @ V)",
          "lang": "python"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Combine",
          "note": "Weight value vectors by attention scores to form the output."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Attention weights are not a reliable explanation of a model decision.",
          "kind": "warn"
        }
      ]
    }
  ]
};
