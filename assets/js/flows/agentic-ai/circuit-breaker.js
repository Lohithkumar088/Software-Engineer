FLOWS["agentic-ai/circuit-breaker"] = {
  "title": "Circuit breakers for AI tools",
  "nodes": [
    {
      "id": "n0",
      "label": "Observe",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Open",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Probe",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Recover",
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
          "label": "Observe",
          "note": "Count recent failures and timeouts for the dependency."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Open",
          "note": "Temporarily reject calls after a configured failure threshold."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Probe",
          "note": "After a cooldown allow a limited recovery probe."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Recover",
          "note": "Close the circuit after recovery or reopen on failure."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A circuit breaker does not replace timeouts and bounded retries.",
          "kind": "warn"
        }
      ]
    }
  ]
};
