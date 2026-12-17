import type { smallModelRates } from "./pricing";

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

const flash = "Use Flash. The larger 4B variant is capacity-limited and may return 503 model_unavailable at no charge.";
/** One card per capability, with Flash listed first where available. */
export const more: { name: string; use: string; ids: (keyof typeof smallModelRates)[]; route: string; text: string; docs: string }[] = [
  { name: "Embed", use: "Embeddings", ids: ["tenvor-embed"], route: "/v1/embeddings", text: "Turn text into vectors for search and matching.", docs: "/docs/api/embeddings" },
  { name: "Rerank", use: "Search ranking", ids: ["tenvor-rerank"], route: "/v1/rerank", text: "Order search results by how well they answer a query.", docs: "/docs/api/rerank" },
  { name: "Guard", use: "Moderation", ids: ["tenvor-guard-flash", "tenvor-guard"], route: "/v1/moderations", text: flash, docs: "/docs/api/moderations" },
  { name: "Classify", use: "Classification", ids: ["tenvor-classify-flash", "tenvor-classify"], route: "/v1/classifications", text: flash, docs: "/docs/api/classifications" },
  { name: "Voice", use: "Text-to-speech", ids: ["tenvor-voice"], route: "/v1/audio/speech", text: "54 voices that read English.", docs: "/docs/api/audio-speech" },
];
export const cyber = { name: "Tenvor Fast Cyber", use: "Invite-only preview", id: "tenvor-fast-cyber", text: "A defensive-security fine-tune of Fast with the same 128K context." };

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
