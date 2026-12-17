import type { Metadata } from "next";
import PageEffects from "@/components/PageEffects";
import CtaBand from "@/components/CtaBand";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Products | Tenvor", "/products", "One GPU network, six ways to use it: an OpenAI-compatible API for open models, served by distributed GPUs in sealed containers.");

export default function Page() {
  return (
    <>
      <main className="subpage">
        <Services />
        <Stats />
        <CtaBand num="03" eyebrow="Pricing" title="Plans and token pricing." text="New accounts start with $5 of free credit, valid for 14 days. You won’t pay for failed node attempts."
          primary={{ href: "/pricing", label: "See pricing" }} secondary={{ href: "/docs/quickstart", label: "Read the quickstart" }} />
      </main>
      <PageEffects intro={false} />
    </>
  );
}
