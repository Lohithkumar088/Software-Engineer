FLOWS["ollama/modelfile"] = {
  "title": "Modelfiles and settings",
  "nodes": [
    {
      "id": "n0",
      "label": "Base",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Configure",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Build",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Compare",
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
          "label": "Base",
          "note": "Choose an installed base model in a Modelfile with FROM."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Configure",
          "note": "Set supported parameters and a system message for the task."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Build",
          "note": "Create a named model with ollama create using the Modelfile.",
          "code": "FROM llama3.2\nPARAMETER temperature 0.3\nSYSTEM You explain engineering concepts with short examples.",
          "lang": "text"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Compare",
          "note": "Evaluate responses against the base model on the same prompts."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A system message changes behavior but does not retrain weights.",
          "kind": "warn"
        }
      ]
    }
  ]
};
