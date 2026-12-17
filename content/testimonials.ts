export type Testimonial = { tag: string; text: string; href: string; label: string; dest: string };

// Facts from our own pricing, trust and docs pages; no customer quotes.
export const testimonials: Testimonial[] = [
  { tag: "$5 free", text: "One trial per verified email, no card required. Unused credit expires 14 days after signup.", href: "/pricing", label: "Pricing", dest: "Pricing page" },
  { tag: "$0.06 / 1M", text: "Per-token prices for input, cached input and output. No GPU hours.", href: "/models", label: "Models", dest: "Models page" },
  { tag: "Built-in failover.", text: "Tenvor can retry on another available node at no extra cost if the first node drops before replying.", href: "/trust", label: "Trust", dest: "Trust page" },
  { tag: "Sealed", text: "Every request runs in a sealed container on the node.", href: "/trust", label: "Trust", dest: "Trust page" },
  { tag: "One API", text: "OpenAI-compatible. Change the base URL and keep your code.", href: "/docs/quickstart", label: "Quickstart", dest: "Quickstart docs" },
  { tag: "Retention", text: "Nodes keep no request log. Tenvor temporarily stores requests and results for processing, quality checks and recovery.", href: "/legal/privacy", label: "Privacy", dest: "Privacy policy" },
];
