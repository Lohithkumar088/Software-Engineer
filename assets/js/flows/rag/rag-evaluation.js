FLOWS["rag/rag-evaluation"] = {
  "title": "RAG evaluation",
  "nodes": [
    {
      "id": "n0",
      "label": "Dataset",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Retrieve",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Answer",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Diagnose",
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
          "label": "Dataset",
          "note": "Collect questions with relevant passages and expected answers."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Retrieve",
          "note": "Measure recall at K and ranking quality on the labeled set."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Answer",
          "note": "Assess answer correctness and faithfulness to evidence.",
          "code": "relevant = {'policy-2', 'policy-4'}\nretrieved = ['policy-1', 'policy-4', 'policy-2']\nk = 2\nprint(len(set(retrieved[:k]) & relevant) / len(relevant))",
          "lang": "python"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Diagnose",
          "note": "Inspect failures to identify parsing, retrieval or generation issues."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A single end to end score can hide retrieval failures.",
          "kind": "warn"
        }
      ]
    }
  ]
};
