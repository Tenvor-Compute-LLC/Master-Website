export type Kpi = { value: string; label: string };
export type UseCase = { tool: string; kind: string; status: string; title: string; body: string;
  art: "terminal" | "failover" | "node"; alt: string; href: string; link: string; kpis: Kpi[] };

export const cases: UseCase[] = [
  {
    tool: "OpenCode · Pi", kind: "Coding agents", status: "Live", art: "terminal",
    alt: "An isometric desk: a monitor runs opencode --agent tenvor-agent and asks Allow or Deny before an edit; the request passes an approval gate on a light trail to a GPU node serving tenvor-fast, and cached input costs half the input price",
    title: "A coding agent on open models, set up in one line",
    body: "Run OpenCode or Pi on Tenvor with one setup command. The tenvor-agent asks before every tool call, and follow-up turns can reuse cached input at half the input price.",
    href: "/docs/integrations/pi", link: "Read the Pi guide",
    kpis: [{ value: "1 line", label: "Setup command" }, { value: "Half price", label: "Cached input" }, { value: "128K", label: "Context tokens" }],
  },
  {
    tool: "OpenAI SDK", kind: "Chat apps", status: "Live", art: "failover",
    alt: "An isometric scene: a laptop sends a request on a light trail to a GPU node that drops it with no output, marked with a red cross; the request is retried once on a free node, and the failed try is billed $0.00",
    title: "Built-in failover.",
    body: "Tenvor can retry on another available node at no extra cost if the first node drops before replying. Failed node attempts are free.",
    href: "/docs/api/chat-completions", link: "Read the API reference",
    kpis: [{ value: "$0.06", label: "Input per 1M tokens" }, { value: "$0.00", label: "Failed node attempts billed" }, { value: "$5", label: "Trial offer, 14 days" }],
  },
  {
    tool: "Tenvor Node", kind: "Run a node", status: "Invite only", art: "node",
    alt: "An isometric PC with a glass side panel beside an NVIDIA GPU inside a sealed container, linked by orange light trails; the container's network line is cut, marked network: none",
    title: "Put an idle NVIDIA card to work on the network",
    body: "Tenvor Node checks your PC before downloading weights. It can serve Fast chat, serve qualifying small-model packs or wait if neither qualifies.",
    href: "/operators", link: "See what a node needs",
    kpis: [{ value: "6 GB+", label: "NVIDIA VRAM and 10 GB disk for small models" }, { value: "~35 GB", label: "Free disk for Fast chat" }, { value: "50", label: "Tokens/s · Standard short-context decode benchmark" }],
  },
];
