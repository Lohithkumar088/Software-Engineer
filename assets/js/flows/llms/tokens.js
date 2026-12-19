FLOWS["llms/tokens"] = {
  "title": "Tokenization and context",
  "nodes": [
    {
      "id": "n0",
      "label": "Text",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Tokenize",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Budget",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Decode",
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
          "label": "Text",
          "note": "Start with a prompt containing ordinary and unusual words."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Tokenize",
          "note": "The tokenizer splits text into vocabulary units and maps them to IDs."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Budget",
          "note": "Count input and generated tokens against the context window.",
          "code": "text = 'Vector search helps.'\nprint('Characters:', len(text))\nprint('Words:', len(text.split()))\n# Use the selected model's tokenizer for real token counts.",
          "lang": "python"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Decode",
          "note": "Convert generated token IDs back into text."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A token is not always a word and tokenizers differ by model.",
          "kind": "warn"
        }
      ]
    }
  ]
};
