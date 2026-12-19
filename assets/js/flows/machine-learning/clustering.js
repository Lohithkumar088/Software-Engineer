FLOWS["machine-learning/clustering"] = {
  "title": "Clustering methods",
  "nodes": [
    {
      "id": "n0",
      "label": "Scale",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Group",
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
      "label": "Inspect",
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
          "label": "Scale",
          "note": "Choose features and scale them to make distances meaningful."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Group",
          "note": "K means alternates assignment and centroid updates."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Compare",
          "note": "Hierarchical methods merge groups while DBSCAN finds dense regions.",
          "code": "from sklearn.cluster import KMeans\nfrom sklearn.preprocessing import StandardScaler\nX = StandardScaler().fit_transform([[1, 10], [2, 12], [8, 90], [9, 85]])\nprint(KMeans(n_clusters=2, n_init=10, random_state=7).fit_predict(X))",
          "lang": "python"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Inspect",
          "note": "Use domain review and suitable metrics to assess clusters."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "K means favors roughly spherical groups and needs a chosen K.",
          "kind": "warn"
        }
      ]
    }
  ]
};
