FLOWS["rag/hybrid-search"] = {
  "title": "Hybrid search",
  "nodes": [
    {
      "id": "n0",
      "label": "Lexical",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Vector",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Fuse",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Review",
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
          "label": "Lexical",
          "note": "Use a lexical method such as BM25 to find exact terms."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Vector",
          "note": "Find semantically similar passages with vector search."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Fuse",
          "note": "Combine ranked lists using reciprocal rank fusion.",
          "code": "rankings = [['doc1', 'doc2', 'doc3'], ['doc3', 'doc1', 'doc4']]\nscores = {}\nfor ranking in rankings:\n    for rank, doc in enumerate(ranking, 1):\n        scores[doc] = scores.get(doc, 0) + 1 / (60 + rank)\nprint(sorted(scores, key=scores.get, reverse=True))",
          "lang": "python"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Review",
          "note": "Compare retrieval on names, IDs and paraphrases."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Similarity scores from different methods are not directly comparable.",
          "kind": "warn"
        }
      ]
    }
  ]
};
