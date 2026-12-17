// Text of https://tenvor.io/developers (captured 2026-11-20), word for word, split by section.
export const CONSOLE = "https://app.tenvor.io";

export const hero = {
  title: "One API call. Routed to the best machine.",
  lead: "Use your OpenAI SDK with Tenvor’s base URL and API key. Each completed request comes with an itemised receipt.",
  start: "Start free, no card required. The $5 trial offer expires 14 days after signup.",
  note: "Generate a new Idempotency-Key for each request and reuse it only to retry that request.",
};

export const code: { id: string; label: string; file: string; lines: string[] }[] = [
  { id: "python", label: "Python", file: "change the base URL", lines: [
    "import os, uuid",
    "from openai import OpenAI",
    "client = OpenAI(",
    "  base_url=\"https://orchestrator.tenvor.io/v1\",",
    "  api_key=os.environ[\"TENVOR_API_KEY\"],",
    ")",
    "ask = \"Summarise this support ticket in one line.\\n\\n\"",
    "ticket = \"I paid twice. Can you refund one charge?\"",
    "key = str(uuid.uuid4())",
    "reply = client.chat.completions.create(",
    "  model=\"tenvor-fast\",",
    "  messages=[{\"role\": \"user\", \"content\": ask + ticket}],",
    "  extra_headers={\"Idempotency-Key\": key},",
    ")",
    "print(reply.choices[0].message.content)",
  ] },
  { id: "node", label: "Node", file: "change the base URL", lines: [
    "import { randomUUID } from \"node:crypto\";",
    "import OpenAI from \"openai\";",
    "const client = new OpenAI({",
    "  baseURL: \"https://orchestrator.tenvor.io/v1\",",
    "  apiKey: process.env.TENVOR_API_KEY,",
    "});",
    "const ask =",
    "  \"Summarise this support ticket in one line.\\n\\n\";",
    "const ticket = \"I paid twice. Can you refund one charge?\";",
    "const key = randomUUID();",
    "const reply = await client.chat.completions.create({",
    "  model: \"tenvor-fast\",",
    "  messages: [{ role: \"user\", content: ask + ticket }],",
    "}, { headers: { \"Idempotency-Key\": key } });",
    "console.log(reply.choices[0].message.content);",
  ] },
  { id: "curl", label: "curl", file: "change the base URL", lines: [
    "KEY=$(date +%s)-$RANDOM  # new for each request; reuse to retry",
    "curl https://orchestrator.tenvor.io/v1/chat/completions \\",
    "  -H \"Authorization: Bearer $TENVOR_API_KEY\" \\",
    "  -H \"Content-Type: application/json\" \\",
    "  -H \"Idempotency-Key: $KEY\" \\",
    "  -d '{",
    "  \"model\": \"tenvor-fast\",",
    "  \"messages\": [{\"role\": \"user\", \"content\":",
    "  \"Summarise this support ticket in one line.\\n\\nI paid twice. Can you refund one charge?\"}]",
    "}'",
  ] },
];

/** The receipt for the sample response: [line, tokens, rate, dollars]. */
export const receipt = [
  ["input", "1,180 tokens", "at $0.06 per million", "$0.000071"],
  ["output", "20 tokens", "at $0.36 per million", "$0.000007"],
  ["charged", "", "minimum", "$0.000134"],
];

export const response = {
  node: "Tenvor Node tests each operator’s GPU before it serves requests. Your request runs in a sealed container.",
  every: "Every completed request gets its own receipt.",
  json: [
    "{",
    "  \"id\": \"chatcmpl-…\",",
    "  \"model\": \"tenvor-fast\",",
    "  \"choices\": [{ \"message\": {",
    "    \"role\": \"assistant\",",
    "    \"content\": \"Customer was charged twice for one order and wants the second payment refunded.\"",
    "  } }],",
    "  \"usage\": {",
    "    \"prompt_tokens\": 1180,",
    "    \"completion_tokens\": 20,",
    "    \"total_tokens\": 1200",
    "  },",
    "  \"billing\": { \"charged_micro_usd\": 134, … }",
    "}",
  ],
};

export const price = {
  rows: [["$0.06", "per million tokens in"], ["$0.36", "per million tokens out"], ["131,072", "tokens in the context window"]],
  text: "Tenvor 4.0 pricing · Fast Standard · $0.03 per million cached input tokens · $0.000134 minimum per billable request.",
  plans: "Monthly plans and card payments are not open yet.",
};

export const works = {
  yes: ["Chat completions", "<a href=\"/docs/api/embeddings\" class=\"dev__a\">Embeddings</a>", "<a href=\"/docs/api/rerank\" class=\"dev__a\">Rerank</a>", "<a href=\"/docs/api/moderations\" class=\"dev__a\">Moderations</a>", "<a href=\"/docs/api/classifications\" class=\"dev__a\">Classifications</a>", "<a href=\"/docs/api/audio-speech\" class=\"dev__a\">Audio (text-to-speech)</a>", "System, user and assistant messages", "Streaming", "Function tools, run by your code", "<code>temperature</code>, <code>top_p</code>, <code>stop</code>, <code>max_tokens</code>", "Idempotency keys", "Usage and charge for every request", "Fetch a result again by its id", "JSON mode, structured output and sampler controls", "<code>reasoning_effort</code> thinking levels, with the thinking returned as <code>reasoning_content</code>"],
  no: ["Image input"],
  note: "A request that uses a control or an input Tenvor does not support is rejected with an error. Accepted fields with no effect are named in X-Tenvor-Ignored-Parameters.",
};

export const tools = [
  { href: "/docs/quickstart", name: "The OpenAI SDKs", text: "Python and Node. Change the base URL." },
  { href: "/docs/integrations/pi", name: "Pi", text: "Our recommended tool. Set up with one command." },
  { href: "/docs/integrations/opencode", name: "OpenCode", text: "Set up with a one-line installer." },
  { href: "/docs/integrations/jetbrains", name: "JetBrains AI Assistant", text: "Add Tenvor as an OpenAI-compatible provider." },
];

export const model = {
  title: "Live now: Tenvor Fast.",
  rows: [["API id", "tenvor-fast"], ["Context window", "128K (131,072 tokens)"], ["Max input", "131,071 tokens with reasoning off"], ["Max output", "65,536 tokens within context"], ["Reasoning", "6 levels"]],
};

export const alpha = [
  "Tenvor is in alpha. Current limits are on the <a href=\"/trust\">Trust page</a>.",
  "Failed node attempts are free. Tenvor can retry on another available node at no extra cost if the first node drops before replying.",
  "Stopping a request or reaching the output limit may incur a charge. Check Usage for the final amount.",
  "Requests run in a sealed container, but they are not yet encrypted on the node that runs them. Use Tenvor for work that is not sensitive.",
];

export const steps = [
  { name: "Sign up", text: "One $5 trial per verified email for Chat, Work and the API. Check your balance in the console." },
  { name: "Create an API key", text: "In the <a href=\"https://app.tenvor.io/console?view=keys\" target=\"_blank\" rel=\"noopener\">Console</a>. Keys look like <code>sk-dc-…</code>" },
  { name: "Change your base URL", text: "Keep your SDK. The model id is <code>tenvor-fast</code>" },
];
