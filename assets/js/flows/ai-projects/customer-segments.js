FLOWS["ai-projects/customer-segments"] = {
  "title": "Customer segmentation",
  "nodes": [
    {
      "id": "n0",
      "label": "Aggregate",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Scale",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Cluster",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Interpret",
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
          "label": "Aggregate",
          "note": "Compute customer recency, frequency and spend over a fixed window."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Scale",
          "note": "Scale features and inspect outliers."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Cluster",
          "note": "Compare several K means settings and inspect cluster stability."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Interpret",
          "note": "Describe groups using original units and validate business usefulness."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Clusters are not automatically meaningful customer types.",
          "kind": "warn"
        }
      ]
    }
  ]
};
