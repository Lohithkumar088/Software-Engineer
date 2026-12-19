FLOWS["deep-learning/cnn"] = {
  "title": "Convolutional networks",
  "nodes": [
    {
      "id": "n0",
      "label": "Image",
      "sub": "Stage 1",
      "x": 115,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "users"
    },
    {
      "id": "n1",
      "label": "Filter",
      "sub": "Stage 2",
      "x": 370,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "server"
    },
    {
      "id": "n2",
      "label": "Pool",
      "sub": "Stage 3",
      "x": 630,
      "y": 230,
      "w": 165,
      "h": 66,
      "kind": "cache"
    },
    {
      "id": "n3",
      "label": "Predict",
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
          "label": "Image",
          "note": "Represent an image as a height by width by channel tensor."
        },
        {
          "from": "n0",
          "to": "n1",
          "label": "Filter",
          "note": "Slide learned kernels over local regions to form feature maps."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "Pool",
          "note": "Downsample or use strided convolutions to reduce spatial size."
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "Predict",
          "note": "Aggregate features and produce class scores."
        },
        {
          "at": "n3",
          "label": "Common pitfall",
          "note": "Padding and stride change output dimensions.",
          "kind": "warn"
        }
      ]
    }
  ]
};
