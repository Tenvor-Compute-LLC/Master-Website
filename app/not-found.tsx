import type { Metadata } from "next";
import SiteLayout from "./(site)/layout";
import PageEffects from "@/components/PageEffects";
import { Btn, Eyebrow, H2 } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found | Tenvor", robots: { index: false, follow: true }, alternates: { canonical: null } };

export default function NotFound() {
  return (
    <SiteLayout>
      <main className="subpage">
        <section className="sec">
          <div className="wrap">
            <div className="reveal">
              <Eyebrow>404</Eyebrow>
              <H2 h1>Page not found.</H2>
              <p className="lead">This page does not exist or has moved.</p>
              <p style={{ marginTop: 24 }}><Btn href="/" variant="accent">Go to the home page</Btn></p>
            </div>
          </div>
        </section>
      </main>
      <PageEffects intro={false} />
    </SiteLayout>
  );
}
