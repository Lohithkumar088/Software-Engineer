FLOWS["rag/bm25"] = {
  "title": "BM25 keyword search",
  "nodes": [
    {
      "id": "n0",
      "label": "Tokenize",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Weight",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Score",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Rank",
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
          "label": "Tokenize",
          "note": "Build an inverted index of terms and document IDs."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Weight",
          "note": "Estimate how informative each query term is across the corpus."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Score",
          "note": "Combine term frequency saturation with document length normalization."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Rank",
          "note": "Return the highest scoring authorized documents."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Exact keyword search may miss paraphrases.",
          "kind": "warn"
        }
      ]
    }
  ]
};
