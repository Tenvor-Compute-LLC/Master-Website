import { smallModelPage } from "./small-model";

export default smallModelPage({
  path: "/docs/api/rerank",
  title: "Rerank API",
  intro: "Rank documents by how well they match a query.",
  endpoint: "/v1/rerank",
  body: {
    model: "tenvor-rerank",
    query: "What is the capital of France?",
    documents: ["Paris is the capital of France.", "Bananas are yellow."],
  },
  fields: [
    ["query", "The question or search text."],
    ["documents", "An array of strings to rank against the query."],
    ["top_n", "Optional. How many of the highest-ranked documents to return."],
  ],
  response: "Each result gives the original document’s <code>index</code> and its <code>relevance_score</code>. Here the first document ranks higher.",
  example: {
    "object": "list",
    "results": [
      {
        "index": 0,
        "relevance_score": 8.772827
      },
      {
        "index": 1,
        "relevance_score": -11.002202
      }
    ],
    "usage": {
      "total_tokens": 34
    }
  },
  prev: { href: "/docs/api/embeddings", label: "Embeddings" },
  next: { href: "/docs/api/moderations", label: "Moderations" },
});
