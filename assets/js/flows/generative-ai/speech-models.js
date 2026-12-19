FLOWS["generative-ai/speech-models"] = {
  "title": "Speech and multimodal audio",
  "nodes": [
    {
      "id": "n0",
      "label": "Capture",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Recognize",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Respond",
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
          "label": "Capture",
          "note": "Convert audio into frames and check supported sample rates."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Recognize",
          "note": "An ASR model produces a transcript from the audio."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Respond",
          "note": "Generate a text response and synthesize speech, or use a compatible audio model."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Review",
          "note": "Measure transcription errors and end to end latency with consent."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A transcript can lose tone and speaker information.",
          "kind": "warn"
        }
      ]
    }
  ]
};
