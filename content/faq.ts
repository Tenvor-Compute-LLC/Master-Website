export type Faq = { q: string; a: string; href?: string };

export const faqs: Faq[] = [
  { q: "What is Tenvor?", a: "One OpenAI-compatible API for open models, served by GPUs in PCs around the world. Each request goes to the machine best suited for it, and if one drops, another may take over." },
  { q: "Is it safe to run on other people’s PCs?", a: "Each request runs in a sealed container: no network, rootless, reading only the model files. It is sealed, not encrypted: the node can read your prompt, so keep sensitive data out during the alpha.", href: "/trust" },
  { q: "Do you keep my prompts and outputs?", a: "We temporarily store prompts and outputs for processing and recovery. We only use your content for general model training if you separately opt in.", href: "/legal/privacy" },
  { q: "Which models can I use?", a: "Tenvor Fast (tenvor-fast) for writing, code and tools, with a 64K context, reasoning and streaming. The Models page also lists Tenvor Cyber and our decision, search, safety and speech models.", href: "/models" },
  { q: "What does it cost?", a: "New accounts get $5 of free credit for 14 days, with no card needed. Tenvor Fast at Standard speed costs $0.06 per million input tokens and $0.36 per million output tokens.", href: "/pricing" },
  { q: "Do I need to change my code?", a: "Only the base URL and the key. Tenvor speaks the OpenAI API, so the OpenAI SDKs, curl and JetBrains AI work as they are, and OpenCode and Pi set up in one line.", href: "/docs/quickstart" },
  { q: "What happens if a machine drops out?", a: "If a node fails before sending output, Tenvor may retry once on another available node. Failed node attempts are free, but cancelling after processing starts or reaching your output limit can incur a charge.", href: "/docs/models-and-limits" },
  { q: "Can I run a node on my own GPU?", a: "Yes, by invitation. You need an NVIDIA card with 10 GB+ of video memory on Windows 11 or Linux. The app tests your PC first, and you can pause it any time. Payouts are not open yet.", href: "/operators" },
  { q: "How is my data handled?", a: "Nodes keep no request log, but the operator can read your prompt and output. Keep secrets and sensitive or regulated data out of requests.", href: "/trust" },
  { q: "Do I need a plan?", a: "You can use prepaid credit without a plan, but plan purchases and $10 top-ups for 250 credits are unavailable. Monthly plans list Lite ($6, 44 credits per weekly window, 20% rollover), Plus ($18, 132 credits, 40%) and Max ($60, 440 credits, 60%).", href: "/docs/billing" },
  { q: "Can I cancel?", a: "When subscriptions open, you can cancel at any time from the console or by writing to billing@tenvor.io. Cancellation takes effect at the end of the paid month, and you keep the plan until then.", href: "/legal/service-credits" },
  { q: "Is there a money-back guarantee?", a: "When purchases open, you can request a refund for the unused part of the current month’s plan. It is an alpha guarantee, and each account can use it once.", href: "/legal/service-credits" },
];
