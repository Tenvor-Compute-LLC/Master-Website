"use client";
import { useEffect, useState } from "react";
import { getStatus } from "@/lib/uptime";
import { overall } from "./LiveStatus";

/** Hero badge: overall state of the monitors on status.tenvor.io. Never green unless a fresh check says so. */
export default function StatusBadge() {
  const [[label, tone], set] = useState(["Service status", "pend"]);

  useEffect(() => {
    const tick = () => {
      if (document.visibilityState !== "visible") return;
      getStatus().then(s => set(s.state === "ok" ? overall(s.groups.flatMap(g => g.monitors)) : ["Live status unavailable.", "pend"]));
    };
    tick();
    const id = window.setInterval(tick, 60_000);
    document.addEventListener("visibilitychange", tick);
    return () => { clearInterval(id); document.removeEventListener("visibilitychange", tick); };
  }, []);

  return <a className="pill__hi" href="https://status.tenvor.io" target="_blank" rel="noopener"><i className={`dot dot--${tone}`}></i>{label}</a>;
}
