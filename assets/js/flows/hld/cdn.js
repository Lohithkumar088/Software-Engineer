FLOWS["hld/cdn"] = {
  "title": "CDN request and cache lifecycle",
  "nodes": [
    {
      "id": "route",
      "label": "Route request",
      "sub": "Choose an edge",
      "x": 150,
      "y": 130,
      "w": 190
    },
    {
      "id": "cache",
      "label": "Check cache",
      "sub": "Key and freshness",
      "x": 500,
      "y": 130,
      "w": 190
    },
    {
      "id": "origin",
      "label": "Fetch on miss",
      "sub": "Origin or upstream",
      "x": 850,
      "y": 130,
      "w": 190
    },
    {
      "id": "store",
      "label": "Store response",
      "sub": "If policy permits",
      "x": 850,
      "y": 390,
      "w": 190
    },
    {
      "id": "hit",
      "label": "Serve hit",
      "sub": "Fresh edge response",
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
          "label": "Route request",
          "note": "DNS and CDN routing direct the client to an appropriate edge location.",
          "at": "route"
        },
        {
          "label": "Check cache key",
          "note": "The edge looks up the cache key and checks freshness.",
          "from": "route",
          "to": "cache"
        },
        {
          "label": "Miss: fetch origin",
          "note": "If the object is missing or needs revalidation, the edge contacts the origin.",
          "from": "cache",
          "to": "origin"
        },
        {
          "label": "Store if eligible",
          "note": "Cache eligible responses according to cache headers and policy.",
          "from": "origin",
          "to": "store"
        },
        {
          "label": "Later fresh hit",
          "note": "A later request for the same fresh object can be served from the edge.",
          "from": "store",
          "to": "hit"
        }
      ]
    }
  ]
};
