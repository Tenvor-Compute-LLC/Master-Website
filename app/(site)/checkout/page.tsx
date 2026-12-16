import type { Metadata } from "next";
import { Suspense } from "react";
import SitePageView from "@/components/SitePage";
import { checkoutPage, isPlan } from "@/content/pages/checkout";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = { ...pageMeta("Checkout | Tenvor", "/checkout", checkoutPage("plus").intro), robots: { index: false, follow: true } };

type Props = { searchParams: Promise<{ plan?: string | string[] }> };

// The plan comes from the query string, so this part renders per request.
async function Checkout({ searchParams }: Props) {
  const { plan } = await searchParams;
  const id = isPlan(plan) ? plan : "plus";
  return <SitePageView page={checkoutPage(id)} />;
}

export default function Page({ searchParams }: Props) {
  return <Suspense><Checkout searchParams={searchParams} /></Suspense>;
}
