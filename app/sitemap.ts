import type { MetadataRoute } from "next";
import { SITE } from "@/lib/seo";

// Every public route; /checkout is left out (noindex).
const routes = ["/", "/about", "/chat", "/contact", "/developers", "/docs", "/docs/api/chat-completions", "/docs/api/embeddings", "/docs/api/rerank", "/docs/api/moderations", "/docs/api/classifications", "/docs/api/audio-speech", "/docs/billing", "/docs/integrations/jetbrains", "/docs/integrations/opencode", "/docs/integrations/pi", "/docs/models-and-limits", "/docs/quickstart", "/docs/troubleshooting", "/good", "/legal", "/legal/acceptable-use", "/legal/cookies", "/legal/privacy", "/legal/provider-terms", "/legal/public-alpha-risk", "/legal/security", "/legal/service-credits", "/legal/subprocessors", "/legal/terms", "/models", "/operators", "/pricing", "/products", "/status", "/trust", "/llms.txt", "/llms-full.txt"];

export default function sitemap(): MetadataRoute.Sitemap {
  // The build date tells crawlers and LLM tools to fetch each page again after a release.
  const lastModified = new Date();
  return routes.map(r => ({
    url: SITE + (r === "/" ? "" : r),
    lastModified,
    changeFrequency: r.startsWith("/legal") ? "monthly" : "weekly",
    priority: r === "/" ? 1 : r.split("/").length === 2 ? 0.8 : 0.6,
  }));
}
