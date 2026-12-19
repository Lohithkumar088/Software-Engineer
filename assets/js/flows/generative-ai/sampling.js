FLOWS["generative-ai/sampling"] = {
  "title": "Generation settings",
  "nodes": [
    {
      "id": "n0",
      "label": "Logits",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Adjust",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Sample",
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
          "label": "Logits",
          "note": "Read the model scores for possible next tokens."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Adjust",
          "note": "Temperature changes the sharpness of the distribution."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Sample",
          "note": "Top p limits sampling to a set of likely tokens.",
          "code": "import numpy as np\nlogits = np.array([2.0, 1.0, 0.0])\nfor temperature in [0.5, 1.0, 2.0]:\n    p = np.exp((logits - logits.max()) / temperature)\n    print(temperature, p / p.sum())",
          "lang": "python"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Compare",
          "note": "Run repeated examples and assess diversity and correctness."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Lower temperature does not guarantee identical or correct output.",
          "kind": "warn"
        }
      ]
    }
  ]
};
