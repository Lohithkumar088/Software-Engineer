FLOWS["agentic-ai/tracing"] = {
  "title": "Tracing AI workflows",
  "nodes": [
    {
      "id": "n0",
      "label": "Start",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Span",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Link",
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
          "label": "Start",
          "note": "Assign a trace ID to the incoming request."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Span",
          "note": "Record timing and status for each retrieval and model call."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Link",
          "note": "Propagate trace context across asynchronous work."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Review",
          "note": "Inspect bottlenecks and errors with sensitive fields redacted."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Full prompt logging can expose private information.",
          "kind": "warn"
        }
      ]
    }
  ]
};
