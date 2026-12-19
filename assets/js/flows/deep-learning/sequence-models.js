FLOWS["deep-learning/sequence-models"] = {
  "title": "Sequence models",
  "nodes": [
    {
      "id": "n0",
      "label": "Tokens",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "State",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Memory",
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
          "label": "Tokens",
          "note": "Convert the sequence into vectors."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "State",
          "note": "An RNN updates a hidden state one position at a time."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Memory",
          "note": "LSTM gates help control what information is retained."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Output",
          "note": "Use the hidden representation for a sequence prediction."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Sequential recurrence limits parallelism during training.",
          "kind": "warn"
        }
      ]
    }
  ]
};
