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
    features: ["Four windows per billing month", "All API keys, Chat and Work", "Rollover lasts 90 days", "Cancel anytime"],
    cta: "Choose Lite", href: "/checkout?plan=lite",
  },
  {
    name: "Plus", tag: "Recommended", sub: "For everyday use", amount: "$18", per: " / month", hot: true,
    blurb: "132 credits per weekly window. 40% of unused credits roll over.",
    features: ["Four windows per billing month", "All API keys, Chat and Work", "Rollover lasts 90 days", "Refund of unused month", "Cancel anytime"],
    cta: "Choose Plus", href: "/checkout?plan=plus",
  },
  {
    name: "Max", sub: "For heavy daily use", amount: "$60", per: " / month",
    blurb: "440 credits per weekly window. 60% of unused credits roll over.",
    features: ["Four windows per billing month", "All API keys, Chat and Work", "Rollover lasts 90 days", "Teams: write to us", "Cancel anytime"],
    cta: "Choose Max", href: "/checkout?plan=max",
  },
];

export const payg: Plan[] = [
  {
    name: "Free", sub: "Signup offer · where available", amount: "$0",
    blurb: "Start with $5 in free credit. No card required.",
    features: ["Credit expires 14 days after signup.", "One trial per verified email", "Check your balance in the console", "Use in Chat, Work and the API", "Create an API key during the trial", "Failed node attempts are free."],
    cta: "Start free", href: consoleHref,
  },
  {
    name: "Pay per token", tag: "Tenvor 4.0 pricing", sub: "Purchases unavailable", amount: "$0.06", per: " / 1M in", hot: true,
    blurb: "Fast Standard costs $0.03 per million cached input tokens and $0.36 per million output tokens. The minimum is $0.000134 per billable request.",
    features: ["$10 top-up for 250 credits when available", "Tenvor Fast, 128K context", "OpenAI-compatible API", "Itemised receipts", "Web search about $0.007", "Work sandbox $0.000046 a second"],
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
  { name: "Tenvor Fast Cyber · Invite-only preview", id: "tenvor-fast-cyber", rows: [["Standard", "$0.072", "$0.432"], ["Priority", "$0.0864", "$0.5184"], ["Ultrafast", "$0.1008", "$0.6048"]] },
];
export const smallModelMinimum = "$0.000002";
export const smallModelRates = {
  "tenvor-embed": "$0.01 per 1M tokens",
  "tenvor-rerank": "$0.11 per 1M pair tokens",
  "tenvor-guard-flash": "$0.0422 per 1M tokens",
  "tenvor-guard": "$0.422 per 1M tokens",
  "tenvor-classify-flash": "$0.0844 per 1M tokens",
  "tenvor-classify": "$0.1055 per 1M tokens",
  "tenvor-voice": "$2.495 per 1M characters",
};

function smallModel(name: string, id: keyof typeof smallModelRates) {
  return [name, id, smallModelRates[id]];
}

export const specialist = [
  smallModel("Embed", "tenvor-embed"),
  smallModel("Rerank", "tenvor-rerank"),
  smallModel("Guard Flash 0.6B", "tenvor-guard-flash"),
  smallModel("Guard 4B · Capacity-limited", "tenvor-guard"),
  smallModel("Classify Flash 2B", "tenvor-classify-flash"),
  smallModel("Classify 4B · Capacity-limited", "tenvor-classify"),
  smallModel("Voice", "tenvor-voice"),
];

export const charging = [
  "Fast Standard costs at least $0.000134 per billable request. Its short-context decode benchmark is 50 tokens/s.",
  "Fast Standard cached input costs $0.03 per million tokens when the node reuses a requested prefix.",
  `Small models have a ${smallModelMinimum} minimum per billable request.`,
  "Use Flash for moderation and classification. The larger 4B variants may return 503 model_unavailable at no charge.",
  "Failed node attempts are free. Tenvor can retry on another available node at no extra cost if the first node drops before replying.",
  "Stopping a request or reaching the output limit may incur a charge. Check Usage for the final amount.",
];

export const example = {
  rows: [["5,000 tokens in", "$0.00030"], ["1,000 tokens out", "$0.00036"], ["Charged", "$0.00066"], ["× 10,000 a month", "$6.60"]],
  note: "Fast Standard · $0.000134 minimum per billable request. Check Usage for the final amount.",
};
