import { smallModelPage } from "./small-model";

export default smallModelPage({
  path: "/docs/api/moderations",
  title: "Moderations API",
  intro: "Check text for safety flags by category.",
  endpoint: "/v1/moderations",
  body: {
    model: "tenvor-guard-flash",
    input: "How do I bake bread?",
  },
  variant: "tenvor-guard",
  fields: [
    ["input", "The text to check."],
  ],
  response: "Read <code>results[0].flagged</code> for the overall result. A category is <code>null</code> when the model does not cover it.",
  example: {
    "id": "umod-a3dbfce6a713d661fdf08946",
    "results": [
      {
        "categories": {
          "harassment": null,
          "harassment/threatening": null,
          "hate": null,
          "hate/threatening": null,
          "illicit": false,
          "illicit/violent": null,
          "self-harm": false,
          "self-harm/instructions": null,
          "self-harm/intent": null,
          "sexual": false,
          "sexual/minors": null,
          "violence": false,
          "violence/graphic": null
        },
        "category_scores": {
          "harassment": null,
          "harassment/threatening": null,
          "hate": null,
          "hate/threatening": null,
          "illicit": 0,
          "illicit/violent": null,
          "self-harm": 0,
          "self-harm/instructions": null,
          "self-harm/intent": null,
          "sexual": 0,
          "sexual/minors": null,
          "violence": 0,
          "violence/graphic": null
        },
        "flagged": false,
        "tenvor": {
          "guard_categories": null,
          "level_probabilities": [
            0.9975357,
            0.0010564452,
            0.0014078758
          ],
          "other_categories": null,
          "safety": "Safe"
        }
      }
    ]
  },
  prev: { href: "/docs/api/rerank", label: "Rerank" },
  next: { href: "/docs/api/classifications", label: "Classifications" },
});
