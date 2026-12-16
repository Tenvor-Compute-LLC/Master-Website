"use client";
import { useRef, useState, type KeyboardEvent } from "react";
import { charging, compare, contactHref, example, plansOpen, pricingTabs, specialist, tiered } from "@/content/pricing";
import "@/app/styles/anim-docs.css";
import Head from "./Head";
import PriceReceipt from "./PriceReceipt";
import { Btn } from "./ui";

export default function Pricing() {
  const [tab, setTab] = useState(0);
  const [swapped, setSwapped] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const select = (i: number) => { if (i !== tab) { setTab(i); setSwapped(true); } };
  const onKey = (e: KeyboardEvent) => {
    const n = pricingTabs.length;
    const next = { ArrowRight: (tab + 1) % n, ArrowLeft: (tab - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };
  const cur = pricingTabs[tab];

  return (
    <section className="sec" id="pricing">
      <div className="wrap">
        <Head num="01" h1 eyebrow="Pricing" title="Pay monthly or per token." side="Pick a monthly plan, or pay as you go. New accounts start with $0.25 of free credit; if a node fails, you won’t pay for that attempt." />
        <div className="ptabs mono" role="tablist" aria-label="Pricing options" onKeyDown={onKey}>
          {pricingTabs.map((t, i) => (
            <button key={t.id} ref={el => { tabRefs.current[i] = el; }} type="button" role="tab" id={`ptab-${t.id}`}
              aria-selected={i === tab} aria-controls="ppanel" tabIndex={i === tab ? 0 : -1} onClick={() => select(i)}>{t.label}</button>
          ))}
        </div>
        {/* Remounted per tab so the swap animation replays; after a swap the cards skip the scroll reveal, the section is already on screen. */}
        <div className={`grid3${swapped ? " grid3--swap" : ""}`} role="tabpanel" id="ppanel" aria-labelledby={`ptab-${cur.id}`} key={cur.id}>
          {cur.plans.map(p => (
            <div className={`plan${p.hot ? " plan--hot" : ""} reveal${swapped ? " in" : ""}`} key={p.name}>
              <h4>{p.name}{p.tag && <> <span className="tag mono">{p.tag}</span></>}</h4>
              <p className="mono sub">{p.sub}</p>
              <p className="amt">{p.amount}{p.per && <small className="mono">{p.per}</small>}</p>
              <p>{p.blurb}</p>
              <ul>{p.features.map(f => <li key={f}><svg aria-hidden="true"><use href="#i-check" /></svg>{f}</li>)}</ul>
              {cur.id === "monthly" && !plansOpen
                ? <p className="mono sub">Purchases unavailable</p>
                : <Btn href={p.href} variant={p.hot ? "accent" : "ghost"} block>{p.cta}</Btn>}
            </div>
          ))}
        </div>
        {cur.id === "monthly" ? (
          <details className="pmore">
            <summary className="mono">Compare plans</summary>
            <div className="d-tbl"><table>
              <thead><tr><th></th>{compare.head.map(h => <th key={h}>{h}</th>)}</tr></thead>
              <tbody>
                {compare.rows.map(([k, ...v]) => <tr key={k}><th scope="row">{k}</th>{v.map((x, i) => <td key={i}>{x}</td>)}</tr>)}
                {compare.wide.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td colSpan={3}>{v}{k === "Money-back guarantee" && <> <a href="/legal/service-credits">Refund policy</a>.</>}</td></tr>)}
              </tbody>
            </table></div>
            <p className="pmore__note">{compare.note}</p>
          </details>
        ) : (
          <div className="pmore pmore--open">
            <h3>Only pay for what you use.</h3>
            <p className="pmore__note">Prices per 1 million tokens, unless noted.</p>
            <div className="rates">{tiered.map(m => (
              <div className="d-tbl d-tbl--fit" key={m.id}><table>
                <caption>{m.name} <code>{m.id}</code></caption>
                <thead><tr><th>Speed</th><th>Input</th><th>Output</th></tr></thead>
                <tbody>{m.rows.map(([k, i, o]) => <tr key={k}><th scope="row">{k}</th><td>{i}</td><td>{o}</td></tr>)}</tbody>
              </table></div>
            ))}</div>
            <div className="d-tbl d-tbl--fit"><table>
              <caption>Decisions, search, safety and speech</caption>
              <thead><tr><th>Model</th><th>Price</th></tr></thead>
              <tbody>{specialist.map(([k, id, v]) => <tr key={id}><th scope="row">{k} <code>{id}</code></th><td>{v}</td></tr>)}</tbody>
            </table></div>
            <div className="pmore__cols">
              <div><h3 className="mono">How a request is charged</h3><ul>{charging.map(c => <li key={c}>{c}</li>)}</ul></div>
              <div><h3 className="mono">Example request</h3>
                <div className="d-tbl"><table><tbody>{example.rows.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table></div>
                <p className="pmore__note">{example.note}</p>
              </div>
            </div>
          </div>
        )}
        <PriceReceipt />
        <p className="mono ptabs__note">Teams &amp; Enterprise? <a href={contactHref}>Contact us →</a></p>
      </div>
    </section>
  );
}
