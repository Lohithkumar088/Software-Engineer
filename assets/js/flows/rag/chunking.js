FLOWS["rag/chunking"] = {
  "title": "Document parsing and chunking",
  "nodes": [
    {
      "id": "n0",
      "label": "Parse",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Split",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Overlap",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Inspect",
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
          "label": "Parse",
          "note": "Extract text and retain headings, page numbers and document IDs."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Split",
          "note": "Divide at section boundaries with a measured token budget."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Overlap",
          "note": "Add limited overlap where context crosses boundaries."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Inspect",
          "note": "Review retrieved passages for completeness and duplication."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Large overlaps increase index size and duplicate results.",
          "kind": "warn"
        }
      ]
    }
  ]
};
