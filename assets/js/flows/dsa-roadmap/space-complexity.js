FLOWS["dsa-roadmap/space-complexity"] = {
  "title": "Account for peak memory",
  "nodes": [
    {
      "id": "input",
      "label": "Define input",
      "sub": "n = input size",
      "x": 150,
      "y": 130,
      "w": 190
    },
    {
      "id": "vars",
      "label": "Count variables",
      "sub": "Fixed working state",
      "x": 500,
      "y": 130,
      "w": 190
    },
    {
      "id": "struct",
      "label": "Count structures",
      "sub": "Arrays and maps",
      "x": 850,
      "y": 130,
      "w": 190
    },
    {
      "id": "stack",
      "label": "Count calls",
      "sub": "Maximum stack depth",
      "x": 850,
      "y": 390,
      "w": 190
    },
    {
      "id": "report",
      "label": "Report peak",
      "sub": "Separate output",
      "x": 500,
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
          "note": "Let n be the number of elements.",
          "at": "input"
        },
        {
          "label": "Count fixed state",
          "note": "A fixed number of counters uses O(1) auxiliary space.",
          "from": "input",
          "to": "vars"
        },
        {
          "label": "Count collections",
          "note": "A new array of n elements uses O(n) extra space.",
          "from": "vars",
          "to": "struct"
        },
        {
          "label": "Check recursion",
          "note": "Recursive calls occupy stack frames; peak depth matters.",
          "from": "struct",
          "to": "stack"
        },
        {
          "label": "State peak space",
          "note": "State the maximum live extra memory and describe output separately.",
          "from": "stack",
          "to": "report"
        }
      ]
    }
  ]
};
