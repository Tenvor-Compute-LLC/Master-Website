import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import SitePageView from "@/components/SitePage";
import "@/app/styles/anim-ops.css";
import page from "@/content/pages/operators";

export const metadata: Metadata = pageMeta("Run a node | Tenvor", page.path, page.intro);

export default function Page() {
  // The pitch line is shown on the page only; the meta description keeps the source intro.
  return <SitePageView page={{ ...page, intro: `Serve requests in <span class="accent">sealed containers</span> when your GPU is idle. ${page.intro}` }} />;
}
