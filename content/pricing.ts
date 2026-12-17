export type Plan = {
  name: string;
  tag?: string;
  sub: string;
  amount: string;
  per?: string;
  blurb: string;
  features: string[];
  cta: string;
  href: string;
  hot?: boolean;
};

export const contactHref = "mailto:support@tenvor.io?subject=Tenvor%20team%20or%20enterprise%20pricing";
const consoleHref = "https://app.tenvor.io/console?view=keys";

export const plansOpen = false;

export const monthly: Plan[] = [
  {
    name: "Lite", sub: "For trying it out", amount: "$6", per: " / month",
    blurb: "44 credits per weekly window. 20% of unused credits roll over.",
    features: ["Up to $0.70 in any 5 hours", "Four windows per billing month", "All API keys, Chat and Work", "Rollover lasts 90 days", "Cancel anytime"],
    cta: "Choose Lite", href: "/checkout?plan=lite",
  },
  {
    name: "Plus", tag: "Recommended", sub: "For everyday use", amount: "$18", per: " / month", hot: true,
    blurb: "132 credits per weekly window. 40% of unused credits roll over.",
    features: ["Up to $1.50 in any 5 hours", "Four windows per billing month", "All API keys, Chat and Work", "Rollover lasts 90 days", "Refund of unused month", "Cancel anytime"],
    cta: "Choose Plus", href: "/checkout?plan=plus",
  },
  {
    name: "Max", sub: "For heavy daily use", amount: "$60", per: " / month",
    blurb: "440 credits per weekly window. 60% of unused credits roll over.",
    features: ["Up to $2.30 in any 5 hours", "Four windows per billing month", "All API keys, Chat and Work", "Rollover lasts 90 days", "Teams: write to us", "Cancel anytime"],
    cta: "Choose Max", href: "/checkout?plan=max",
  },
];

export const payg: Plan[] = [
  {
    name: "Free start", sub: "New accounts", amount: "$5", per: " free credit",
    blurb: "Every new account gets free credit to try the API, Chat and Work. No card needed.",
    features: ["Given once, at sign-up", "Valid for 14 days", "One per email address", "No card needed", "One API key for API and Work", "Chat message about $0.0001", "Spend cap $0.10 per Work task", "Failed node attempts billed $0"],
    cta: "Get API key", href: consoleHref,
  },
  {
    name: "Pay per token", tag: "Prepaid", sub: "Purchases unavailable", amount: "$0.06", per: " / 1M in", hot: true,
    blurb: "Tenvor Fast, Standard speed. Output $0.36 per 1M tokens. Minimum $0.000134 a request.",
    features: ["$10 top-up for 250 credits", "Tenvor Fast, 65,536-token context", "OpenAI-compatible API", "A receipt on every request", "Web search about $0.007", "Work sandbox $0.000046 a second"],
    cta: "Get API key", href: consoleHref,
  },
  {
    name: "Teams & Enterprise", sub: "Larger workloads", amount: "Custom",
    blurb: "Running more than one account covers, or buying for a team? Tell us what you plan to run.",
    features: ["Talk to us about volume", "Larger prepaid amounts", "Same API and model", "Alpha: capacity is limited", "No uptime SLA yet"],
    cta: "Write to us", href: contactHref,
  },
];

export const pricingTabs = [
  { id: "monthly", label: "Monthly plans", plans: monthly },
  { id: "payg", label: "Pay as you go", plans: payg },
];

// Detail under each tab, word for word from tenvor.io/pricing.
export const compare = {
  head: ["Lite", "Plus", "Max"],
  rows: [
    ["Weekly allowance", "44 credits", "132 credits", "440 credits"],
    ["5-hour limit", "$0.70", "$1.50", "$2.30"],
    ["Monthly price", "$6", "$18", "$60"],
    ["Unused credits that roll over", "20%", "40%", "60%"],
  ],
  wide: [
    ["Rollover", "Rollover credits expire 90 days after the weekly window ends."],
    ["API keys and Work", "It works with every API key on your account, in any OpenAI-compatible app or agent, and in Work."],
    ["Money-back guarantee", "Not satisfied? Ask for the unused part of this month's plan back."],
  ],
  note: "Each billing month has four equal windows of about a week each. Chat uses the same allowance. When purchases open, a $10 top-up will add 250 credits.",
};

/** Pay-as-you-go list, USD per 1M tokens unless the row says otherwise. The API catalog (/api/catalog/public) must charge the same. */
export const tiered = [
  { name: "Tenvor Fast", id: "tenvor-fast", rows: [["Standard", "$0.06", "$0.36"], ["Priority", "$0.072", "$0.432"], ["Ultrafast", "$0.084", "$0.504"]] },
  { name: "Tenvor Cyber", id: "tenvor-cyber", rows: [["Standard", "$0.072", "$0.432"], ["Priority", "$0.0864", "$0.5184"], ["Ultrafast", "$0.1008", "$0.6048"]] },
];
export const specialist = [
  ["Decisions 2B", "tenvordecisions-2b", "$0.844 in · $0.211 out"],
  ["Decisions 4B", "tenvordecisions-4b", "$0.1055 in · $0.422 out"],
  ["Embeddings", "tenvor-embeddings", "$0.01"],
  ["Reranker", "tenvor-reranker-v2-m3", "$0.11"],
  ["Guard 0.6B", "tenvorguard-0.6b", "$0.0422"],
  ["Guard 4B", "tenvorguard-4b", "$0.422"],
  ["Kokoro speech", "kokoro-82m", "$2.495 per 1M characters"],
];

export const charging = [
  "Each Tenvor Fast request at Standard speed is charged for its tokens or the minimum of $0.000134, whichever is larger.",
  "Cached input is input the serving node can reuse from an earlier request, such as the repeated start of a conversation. It costs half the input price when a request asks for reuse and the node can reuse it.",
  "If a request fails on a node before any output is sent, Tenvor may retry it once on another node, if one is free. You are not charged for the attempt that failed. If a request fails on a node after output has started, you are not charged and it is not retried.",
  "A request that you cancel, or that stops at your own output limit, can be charged for its input and the output it generated.",
];

export const example = {
  rows: [["5,000 tokens in", "$0.00030"], ["1,000 tokens out", "$0.00036"], ["Charged", "$0.00066"], ["× 10,000 a month", "$6.60"]],
  note: "An estimate for Tenvor Fast at Standard speed. The receipt for each request is the charge.",
};
