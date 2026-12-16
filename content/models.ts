export const head = {
  kicker: "Models",
  title: "Open models, one API.",
  intro: "Call any model below by its id, with the OpenAI SDK you already use.",
};

export const live = {
  name: "Tenvor Fast",
  id: "tenvor-fast",
  text: "Draft text, write code, call tools and stream structured responses with Tenvor Fast.",
  tags: ["64K context", "tools", "reasoning", "streaming"],
  prices: [["$0.06", "Input"], ["Half", "Cached input"], ["$0.36", "Output"]],
  per: "per million tokens, Standard speed · minimum $0.000134 a request",
  // limits from Tenvor's public catalog, orchestrator.tenvor.io/api/catalog/public (read 2026-12-15)
  rows: [["Context window", "65,536 tokens"], ["Max output", "65,536 tokens"], ["Max input", "4 MB"],
    ["JSON output", "Object · schema"], ["Reasoning", "6 levels"], ["Used in", "API · Chat & Work"]],
};

/** The rest of the price list in content/pricing.ts: [name, id, use]. */
export const more = [
  ["Tenvor Cyber", "tenvor-cyber", "Defensive security"],
  ["Decisions 2B", "tenvordecisions-2b", "Decisions"],
  ["Decisions 4B", "tenvordecisions-4b", "Decisions"],
  ["Embeddings", "tenvor-embeddings", "Search"],
  ["Reranker", "tenvor-reranker-v2-m3", "Search ranking"],
  ["Guard 0.6B", "tenvorguard-0.6b", "Safety checks"],
  ["Guard 4B", "tenvorguard-4b", "Safety checks"],
  ["Kokoro speech", "kokoro-82m", "Text to speech"],
];

export const use = {
  title: "Swap the base URL.",
  text: "Point any OpenAI client at Tenvor and pass the model id. Streaming, function tools and reasoning are all supported.",
  file: "hello.py",
  code: [
    "# the OpenAI SDK, pointed at Tenvor",
    "client = OpenAI(base_url=\"https://orchestrator.tenvor.io/v1\",",
    "                api_key=os.environ[\"TENVOR_API_KEY\"])",
    "reply = client.chat.completions.create(",
    "    model=\"tenvor-fast\",",
    "    messages=[{\"role\": \"user\", \"content\": \"Hello!\"}],",
    ")",
  ],
};
