import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import PageEffects from "@/components/PageEffects";
import Head from "@/components/Head";
import ModelRoster from "@/components/ModelRoster";
import Globe from "@/components/Globe";
import { Arrow, Btn, Eyebrow, H2 } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { cyber, head, live, more, use } from "@/content/models";
import { smallModelRates } from "@/content/pricing";

export const metadata: Metadata = pageMeta("Models | Tenvor", "/models", head.intro);

const CONSOLE = "https://app.tenvor.io/console?view=keys";
/** Strings green, comments grey: syntax highlighting for the Python sample. */
const py = (l: string) => l.startsWith("#") ? <span className="d-c">{l}</span>
  : l.split(/("[^"]*")/).map((p, i) => i % 2 ? <span key={i} className="d-s">{p}</span> : p);

export default function Page() {
  return (
    <>
      <main className="subpage mdl">
        <section className="sec">
          <div className="wrap split chat">
            <div className="reveal">
              <Eyebrow num="01">{head.kicker}</Eyebrow>
              <H2 h1>{head.title}</H2>
              <p className="lead">{head.intro}</p>
              <div className="band__cta"><Btn href={CONSOLE} variant="accent">Get API key</Btn><Btn href="/docs/models-and-limits" variant="ghost">Models and limits</Btn></div>
            </div>
            <ModelRoster />
          </div>
        </section>

        <section className="sec" id={`m-${live.id}`}>
          <div className="wrap">
            <Head num="02" eyebrow="Live now" title={`${live.name}.`} side={live.text} />
            <div className="stats stats--3 reveal">
              {live.prices.map(([v, l], i) => <div key={l} style={{ "--i": i } as CSSProperties}><small className="mono">{l}</small><b className={i === 0 ? "accent" : undefined}>{v}</b><small className="mono">{v[0] === "$" ? "per million tokens" : "of the input price"}</small><span className="bar"><span></span></span></div>)}
            </div>
            <p className="pmore__note mono mdl__per">{live.per}</p>
            <div className="grid3 grid3--2 mdl__pair">
              <div className="plan reveal">
                <h4>Model <code className="mdl__id">{live.id}</code></h4>
                <ul className="tags">{live.tags.map(t => <li key={t}><span className="mono">{t}</span></li>)}</ul>
                <dl className="mdl__rows">{live.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              </div>
              <div className="plan reveal"><h4>Speed tiers</h4><p>Tenvor Fast offers Standard, Priority, and Ultrafast. Ultrafast targets 500 tokens per second when qualifying capacity is available.</p><Globe /></div>
            </div>
          </div>
        </section>

        <section className="sec" id="more">
          <div className="wrap">
            <Head num="03" eyebrow="Utility models and previews" title="Search, safety, classification and speech." side="Choose a model by capability. Fast Cyber requires an invitation for your account." />
            <div className="grid3">
              {more.map(c => (
                <div className="plan reveal" key={c.name}>
                  <h4>{c.name}</h4>
                  <p className="mono sub">{c.use} · {smallModelRates[c.ids[0]].replace(/^\S+ /, "")}</p>
                  <p>{c.text}</p>
                  <dl className="mdl__rows mdl__card">
                    {c.ids.map(id => <div key={id}><dt><code>{id}</code></dt><dd>{smallModelRates[id].split(" ")[0]}</dd></div>)}
                    <div><dt>POST</dt><dd><code>{c.route}</code></dd></div>
                  </dl>
                  <Link href={c.docs} className="link" aria-label={`Read the ${c.name} docs`}>Read the docs <Arrow className="accent" /></Link>
                </div>
              ))}
              <div className="plan reveal">
                <h4>{cyber.name}</h4>
                <p className="mono sub">{cyber.use}</p>
                <p>{cyber.text}</p>
                <dl className="mdl__rows mdl__card"><div><dt><code>{cyber.id}</code></dt></div></dl>
              </div>
            </div>
            <p className="pmore__note"><a href="/pricing" className="link">See all prices</a></p>
          </div>
        </section>

        <section className="sec band">
          <div className="wrap split chat">
            <div className="reveal">
              <Eyebrow num="04">Use a model</Eyebrow>
              <H2>{use.title}</H2>
              <p className="lead">{use.text}</p>
              <div className="band__cta"><Btn href={CONSOLE} variant="accent">Get API key</Btn><Btn href="/docs/models-and-limits" variant="ghost">Models and limits</Btn></div>
            </div>
            <div className="agent dev__con dev__json reveal">
              <div className="dev__tabs mono"><span className="dev__fn">{use.file}</span></div>
              <pre className="dev__code"><code>{use.code.map((l, i) => <span key={i} className="dev__jl" style={{ "--i": i } as CSSProperties}>{py(l)}{"\n"}</span>)}</code></pre>
            </div>
          </div>
        </section>
      </main>
      <PageEffects intro={false} />
    </>
  );
}
