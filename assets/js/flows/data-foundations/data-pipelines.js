FLOWS["data-foundations/data-pipelines"] = {
  "title": "Data pipelines",
  "nodes": [
    {
      "id": "n0",
      "label": "Ingest",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Validate",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Transform",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Publish",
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
          "label": "Ingest",
          "note": "Read versioned data from a known source."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Validate",
          "note": "Check schema, ranges and freshness before transformation."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Transform",
          "note": "Apply deterministic cleaning and feature logic."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Publish",
          "note": "Write versioned outputs and record lineage."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Avoid silently accepting a changed schema.",
          "kind": "warn"
        }
      ]
    }
  ]
};
