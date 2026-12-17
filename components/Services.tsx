import Link from "next/link";
import { services } from "@/content/services";
import Head from "./Head";
import { Arrow } from "./ui";

export default function Services() {
  return (
    <section className="sec" id="services">
      <div className="wrap">
        <Head num="01" h1 eyebrow="Products" title="One GPU network, six ways to use it."
          side="Start free, no card required. The $5 trial offer expires 14 days after signup."
          cta={{ href: "https://app.tenvor.io/console?view=keys", label: "Start free" }} />
        <div className="svc">
          {services.map((s, i) => (
            <div className="svc__row reveal" key={s.title}>
              <span className="mono accent">{String(i + 1).padStart(2, "0")}</span><span className="ico"><svg><use href={`#${s.icon}`} /></svg></span><h4>{s.title}</h4><div><p>{s.body}</p><small className="mono">{s.scope}</small>{s.href && <Link href={s.href} className="link">{s.link} <Arrow className="accent" /></Link>}</div><span className="mono price">{s.price}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
