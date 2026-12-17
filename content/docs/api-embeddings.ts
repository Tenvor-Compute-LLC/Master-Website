import { smallModelPage } from "./small-model";

export default smallModelPage({
  path: "/docs/api/embeddings",
  title: "Embeddings API",
  intro: "Turn text into a 1,024-dimensional vector for similarity search.",
  endpoint: "/v1/embeddings",
  body: {
    model: "tenvor-embed",
    input: "Tenvor routes requests to open models.",
  },
  fields: [
    ["input", "The text to embed."],
  ],
  response: "The vector is in <code>data[0].embedding</code>. This example shows the first four of 1,024 numbers.",
  example: {
    "object": "list",
    "data": [
      {
        "object": "embedding",
        "index": 0,
        "embedding": [
          -0.046200335,
          -0.015526653,
          -0.008519273,
          0.007835989
        ]
      }
    ],
    "usage": {
      "prompt_tokens": 12,
      "total_tokens": 12
    }
  },
  prev: { href: "/docs/api/chat-completions", label: "Chat Completions" },
  next: { href: "/docs/api/rerank", label: "Rerank" },
});
