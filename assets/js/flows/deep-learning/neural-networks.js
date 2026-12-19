FLOWS["deep-learning/neural-networks"] = {
  "title": "Neural networks",
  "nodes": [
    {
      "id": "n0",
      "label": "Input",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Layer",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Activate",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Output",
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
          "label": "Input",
          "note": "Represent a sample as a vector of numbers."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Layer",
          "note": "Compute weighted sums and add biases."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Activate",
          "note": "Apply nonlinear activations so layers can model complex functions."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Output",
          "note": "Transform final scores into task predictions."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Stacked linear layers without nonlinearities are still linear.",
          "kind": "warn"
        }
      ]
    }
  ]
};
