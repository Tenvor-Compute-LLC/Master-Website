import type { CSSProperties } from "react";
import type { Metadata } from "next";
import PageEffects from "@/components/PageEffects";
import Head from "@/components/Head";
import ModelRoster from "@/components/ModelRoster";
import Globe from "@/components/Globe";
import { Btn, Eyebrow, H2 } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { head, live, more, use } from "@/content/models";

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
            <div className="pmore reveal">
              <div className="d-tbl d-tbl--fit"><table>
                <thead><tr><th scope="col">Model and request ID</th><th scope="col">Use and route</th></tr></thead>
                <tbody>{more.map(([name, id, use, route, variant]) => <tr key={id}><th scope="row">{name}<br /><code>{id}</code>{variant && <><br /><code>{variant}</code></>}</th><td>{use}{route && <><br /><code>POST {route}</code></>}</td></tr>)}</tbody>
              </table></div>
              <p className="pmore__note"><a href="/pricing" className="link">See all prices</a></p>
            </div>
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
