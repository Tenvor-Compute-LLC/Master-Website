import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { DocArticle } from "@/components/DocShell";
import page from "@/content/docs/api-classifications";

export const metadata: Metadata = pageMeta(`${page.title} | Tenvor Docs`, page.path, page.intro);

export default function Page() {
  return <DocArticle page={page} />;
}
