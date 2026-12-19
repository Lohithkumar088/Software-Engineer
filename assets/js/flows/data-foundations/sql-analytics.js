FLOWS["data-foundations/sql-analytics"] = {
  "title": "SQL for analytics",
  "nodes": [
    {
      "id": "n0",
      "label": "Filter",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Join",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Aggregate",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Validate",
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
          "label": "Filter",
          "note": "Select rows within the intended time window."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Join",
          "note": "Join tables on stable keys and check row counts."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Aggregate",
          "note": "Group records by entity to calculate features.",
          "code": "SELECT customer_id, COUNT(*) AS orders, SUM(total) AS spend\nFROM orders\nWHERE order_date >= '2026-01-01'\nGROUP BY customer_id;",
          "lang": "sql"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Validate",
          "note": "Check duplicates and compare totals against the source."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A many to many join can multiply rows.",
          "kind": "warn"
        }
      ]
    }
  ]
};
