FLOWS["ai-foundations/search-planning"] = {
  "title": "Search and planning",
  "nodes": [
    {
      "id": "n0",
      "label": "State",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Expand",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Compare",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Finish",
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
          "label": "State",
          "note": "Represent the starting location and goal as states."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Expand",
          "note": "Generate valid next actions from the current state."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Compare",
          "note": "Use a cost or heuristic to prioritize candidates."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Finish",
          "note": "Return a path when a goal state is reached."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "A heuristic can mislead search if it poorly estimates remaining cost.",
          "kind": "warn"
        }
      ]
    }
  ]
};
