FLOWS["machine-learning/preprocessing"] = {
  "title": "Data preprocessing",
  "nodes": [
    {
      "id": "n0",
      "label": "Inspect",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Clean",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Encode",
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
          "label": "Inspect",
          "note": "Check column types, missingness and duplicate records."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Clean",
          "note": "Choose an imputation strategy using training data only."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Encode",
          "note": "Encode categories and scale numeric features when needed.",
          "code": "import pandas as pd\ntrain = pd.Series([12.0, None, 18.0])\nvalid = pd.Series([None, 21.0])\nmedian = train.median()\nprint(valid.fillna(median).tolist())",
          "lang": "python"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Validate",
          "note": "Apply the fitted transformations unchanged to validation data."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Dropping all incomplete rows can bias the dataset.",
          "kind": "warn"
        }
      ]
    }
  ]
};
