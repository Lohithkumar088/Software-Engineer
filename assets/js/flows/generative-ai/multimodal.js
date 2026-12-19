FLOWS["generative-ai/multimodal"] = {
  "title": "Multimodal generation",
  "nodes": [
    {
      "id": "n0",
      "label": "Accept",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Encode",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Generate",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Verify",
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
          "label": "Accept",
          "note": "Check the model's supported input types and size limits."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Encode",
          "note": "Use the model's modality encoder to create representations."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Generate",
          "note": "Condition the output on the combined context."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Verify",
          "note": "Check outputs against the source image or audio and evaluate errors."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A model may miss small text or spatial details.",
          "kind": "warn"
        }
      ]
    }
  ]
};
