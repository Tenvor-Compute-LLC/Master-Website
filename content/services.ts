export type Service = { icon: string; title: string; body: string; scope: string; price: string; href?: string; link?: string };

export const services: Service[] = [
  { icon: "svc-workflow", title: "OpenAI-Compatible API", body: "Tenvor Fast offers Standard, Priority, and Ultrafast. Ultrafast targets 500 tokens per second when qualifying capacity is available.", scope: "128K context · Streaming · Function tools · Reasoning", price: "$0.06/1M in", href: "/models#more", link: "Embeddings, rerank, moderation, classification and speech" },
  { icon: "svc-strategy", title: "Built-in failover.", body: "Tenvor can retry on another available node at no extra cost if the first node drops before replying. Failed node attempts are free.", scope: "Node scoring · One retry · Signed results", price: "Included" },
  { icon: "svc-sealed", title: "Sealed Containers", body: "Each request runs rootless with no network and reads only model files. Sealed, not encrypted: no sensitive data in alpha.", scope: "No network · Rootless · Read-only weights · Pinned runtime", price: "Included" },
  { icon: "svc-copilots", title: "Chat & Work", body: "A browser workspace on Tenvor Fast. Chat searches the web and reads pages; Work also runs Python on your files and hands back results.", scope: "Web search · File uploads · Python sandbox · Spend caps", price: "Per token" },
  { icon: "svc-agents", title: "Coding Agents", body: "OpenCode and Pi set up in one line; JetBrains AI and any OpenAI client connect with a key. Billed per token, no subscription.", scope: "OpenCode · Pi · JetBrains AI · OpenAI SDKs · curl", price: "$0.36/1M out" },
  { icon: "svc-gpu", title: "Run a Node", body: "Small models start at 6 GB NVIDIA VRAM and 10 GB free disk, depending on the pack. Fast chat needs about 35 GB free disk.", scope: "Checks before download · Standard short-context decode benchmark 50 tokens/s", price: "Invite only" },
];
