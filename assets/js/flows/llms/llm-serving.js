FLOWS["llms/llm-serving"] = {
  "title": "LLM serving and batching",
  "nodes": [
    {
      "id": "n0",
      "label": "Queue",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Prefill",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Batch",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Measure",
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
          "label": "Queue",
          "note": "Accept requests with token and resource limits."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Prefill",
          "note": "Process prompts and allocate cache memory."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Batch",
          "note": "Schedule decoding across active requests as slots become available."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Measure",
          "note": "Track time to first token, output speed and tail latency."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Large batches can improve throughput while increasing latency.",
          "kind": "warn"
        }
      ]
    }
  ]
};
