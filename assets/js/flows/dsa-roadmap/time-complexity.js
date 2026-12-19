FLOWS["dsa-roadmap/time-complexity"] = {
  "title": "Analyze time growth",
  "nodes": [
    {
      "id": "input",
      "label": "Define input",
      "sub": "n = array length",
      "x": 150,
      "y": 130,
      "w": 190
    },
    {
      "id": "count",
      "label": "Count work",
      "sub": "Loop iterations",
      "x": 500,
      "y": 130,
      "w": 190
    },
    {
      "id": "growth",
      "label": "Find growth",
      "sub": "Dominant term",
      "x": 850,
      "y": 130,
      "w": 190
    },
    {
      "id": "report",
      "label": "Compare",
      "sub": "State bound and case",
      "x": 850,
      "y": 390,
      "w": 190
    }
  ],
  "scenarios": [
    {
      "name": "Happy path",
      "steps": [
        {
          "label": "Define n",
          "note": "Let n be the number of elements in the array.",
          "at": "input"
        },
        {
          "label": "Count operations",
          "note": "Count the operations in the loop or recursive calls.",
          "from": "input",
          "to": "count"
        },
        {
          "label": "Find dominant term",
          "note": "Keep the term that grows fastest as n increases.",
          "from": "count",
          "to": "growth"
        },
        {
          "label": "State the bound",
          "note": "State the bound and whether it describes the worst, average or best case.",
          "from": "growth",
          "to": "report"
        }
      ]
    }
  ]
};
