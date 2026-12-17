import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Integrations from "@/components/Integrations";
import Nav from "@/components/Nav";
import PageEffects from "@/components/PageEffects";
import CtaBand from "@/components/CtaBand";
import Process from "@/components/Process";
import Problem from "@/components/Problem";
import Projects from "@/components/Projects";
import Sprite from "@/components/Sprite";
import Testimonials from "@/components/Testimonials";
import { monthly } from "@/content/pricing";
import { SITE, ld } from "@/lib/seo";

const homeLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service", name: "Tenvor open-model API", serviceType: "OpenAI-compatible LLM inference API",
      provider: { "@id": `${SITE}/#org` }, url: SITE, areaServed: "Worldwide",
      description: "One OpenAI-compatible API for open models, served by distributed GPUs in sealed containers. The one-time $5 trial offer requires no card and expires 14 days after signup.",
      offers: monthly.map(p => ({ "@type": "Offer", name: p.name, availability: "https://schema.org/OutOfStock", price: p.amount.replace(/[^0-9.]/g, ""), priceCurrency: "USD", description: "Purchases unavailable. " + p.blurb, url: `${SITE}/pricing` })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(homeLd)} />
      <Sprite />
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Process />
        <Projects />
        <Integrations />
        <Testimonials />
        <CtaBand num="06" eyebrow="Pricing" title="Plans and token pricing." text="The $5 trial offer expires 14 days after signup. Failed node attempts are free."
          primary={{ href: "/pricing", label: "See pricing" }} secondary={{ href: "/products", label: "Explore products" }} />
      </main>
      <Footer />
      <PageEffects />
    </>
  );
}
