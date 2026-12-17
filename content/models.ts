export const head = {
  kicker: "Models",
  title: "Open models, one API.",
  intro: "Use Tenvor Fast for chat and code, or choose a model for search, safety, classification or speech.",
};

export const live = {
  name: "Tenvor Fast",
  id: "tenvor-fast",
  text: "Tenvor Fast is a next-generation hybrid mixture-of-experts model with about 57B total parameters and roughly 3B active in the backbone per token.",
  tags: ["128K context", "tools", "reasoning", "streaming"],
  prices: [["$0.06", "Input"], ["$0.03", "Cached input"], ["$0.36", "Output"]],
  per: "Tenvor 4.0 pricing · Standard · $0.000134 minimum per billable request",
  // Public Chat Completions limits. Input and output share the context window.
  rows: [["Context window", "131,072 tokens"], ["Max input", "131,071 tokens with reasoning off"], ["Max output", "65,536 tokens within context"],
    ["Standard benchmark", "50 tokens/s, short-context decode"],
    ["JSON output", "Object · schema"], ["Reasoning", "6 levels"], ["Used in", "API · Chat & Work"]],
};

/** One row per capability, with Flash listed first where available. */
export const more = [
  ["Embed", "tenvor-embed", "Embeddings", "/v1/embeddings"],
  ["Voice", "tenvor-voice", "Text-to-speech · 54 voices", "/v1/audio/speech"],
  ["Rerank", "tenvor-rerank", "Search ranking", "/v1/rerank"],
  ["Guard", "tenvor-guard-flash", "Moderation · Use Flash. The larger 4B variant is capacity-limited and may return 503 model_unavailable at no charge.", "/v1/moderations", "tenvor-guard"],
  ["Classify", "tenvor-classify-flash", "Classification · Use Flash. The larger 4B variant is capacity-limited and may return 503 model_unavailable at no charge.", "/v1/classifications", "tenvor-classify"],
  ["Tenvor Fast Cyber", "tenvor-fast-cyber", "Invite-only preview · A defensive-security fine-tune of Fast with the same 128K context."],
];

export const use = {
  title: "Swap the base URL.",
  text: "Use the OpenAI SDK with your Tenvor key. Generate a new Idempotency-Key for each request and reuse it on retry.",
  file: "hello.py",
  code: [
    "import os, uuid",
    "from openai import OpenAI",
    "client = OpenAI(base_url=\"https://orchestrator.tenvor.io/v1\",",
    "                api_key=os.environ[\"TENVOR_API_KEY\"])",
    "key = str(uuid.uuid4())",
    "reply = client.chat.completions.create(",
    "    model=\"tenvor-fast\",",
    "    messages=[{\"role\": \"user\", \"content\": \"Hello!\"}],",
    "    extra_headers={\"Idempotency-Key\": key},",
    ")",
    "print(reply.choices[0].message.content)",
  ],
};
