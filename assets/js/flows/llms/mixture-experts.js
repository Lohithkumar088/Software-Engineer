FLOWS["llms/mixture-experts"] = {
  "title": "Mixture of experts",
  "nodes": [
    {
      "id": "n0",
      "label": "Route",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Select",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Combine",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Balance",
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
          "label": "Route",
          "note": "A learned router scores experts for each token."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Select",
          "note": "Choose a small subset of experts for computation."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Combine",
          "note": "Combine the selected expert outputs using routing weights."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Balance",
          "note": "Monitor routing and use load balancing during training."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Total model size can be much larger than active parameters per token.",
          "kind": "warn"
        }
      ]
    }
  ]
};
