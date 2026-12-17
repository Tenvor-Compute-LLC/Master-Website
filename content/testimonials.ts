export type Testimonial = { tag: string; text: string; href: string; label: string; dest: string };

// Facts from our own pricing, trust and docs pages; no customer quotes.
export const testimonials: Testimonial[] = [
  { tag: "$5 free", text: "Every new account gets $5 of free credit, valid for 14 days. No card needed.", href: "/pricing", label: "Pricing", dest: "Pricing page" },
  { tag: "$0.06 / 1M", text: "Per-token prices for input, cached input and output. No GPU hours.", href: "/models", label: "Models", dest: "Models page" },
  { tag: "$0.00 node failure", text: "If a node drops out before any output, another machine may retry the request and you never pay for the failed try.", href: "/trust", label: "Trust", dest: "Trust page" },
  { tag: "Sealed", text: "Every request runs in a sealed container on the node.", href: "/trust", label: "Trust", dest: "Trust page" },
  { tag: "One API", text: "OpenAI-compatible. Change the base URL and keep your code.", href: "/docs/quickstart", label: "Quickstart", dest: "Quickstart docs" },
  { tag: "Retention", text: "Nodes keep no request log. Tenvor temporarily stores requests and results for processing, quality checks and recovery.", href: "/legal/privacy", label: "Privacy", dest: "Privacy policy" },
];
