import { smallModelPage } from "./small-model";

export default smallModelPage({
  path: "/docs/api/classifications",
  title: "Classifications API",
  intro: "Classify text using labels you supply.",
  endpoint: "/v1/classifications",
  body: {
    model: "tenvor-classify-flash",
    input: "My card was charged twice",
    labels: ["billing", "technical", "other"],
  },
  variant: "tenvor-classify",
  fields: [
    ["input", "The text to classify."],
    ["labels", "An array of strings to choose from."],
  ],
  response: "Read <code>data[0].label</code> for the chosen label. <code>scores</code> gives the probability for each label.",
  example: {
    "data": [
      {
        "index": 0,
        "label": "billing",
        "object": "classification",
        "scores": {
          "billing": 0.9977843,
          "other": 0.00056633557,
          "technical": 0.0016493577
        }
      }
    ],
    "object": "list",
    "usage": {
      "total_tokens": 77
    }
  },
  prev: { href: "/docs/api/moderations", label: "Moderations" },
  next: { href: "/docs/api/audio-speech", label: "Audio (text-to-speech)" },
});
