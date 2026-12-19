FLOWS["rag/reranking"] = {
  "title": "Query rewriting and reranking",
  "nodes": [
    {
      "id": "n0",
      "label": "Rewrite",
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
      "label": "Rerank",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Select",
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
          "label": "Rewrite",
          "note": "Resolve conversational references into a standalone search query."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Retrieve",
          "note": "Fetch a wider candidate set from the index."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Rerank",
          "note": "Score query passage pairs with a reranker."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Select",
          "note": "Pass the highest ranked evidence within the context budget."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A rewrite can alter the user's intent, so preserve the original query.",
          "kind": "warn"
        }
      ]
    }
  ]
};
