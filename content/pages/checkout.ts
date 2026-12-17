// Text of https://tenvor.io/checkout?plan=lite|plus|max (captured 2026-11-20 from the rendered page), word for word.
// Card payments are not open there, so this has no payment form: the plan switcher is links, Sign up / Sign in go to the Console.
import type { SitePage } from "./types";

export const plans = {
  lite: { name: "Lite", price: "$6", week: "44 credits", five: "$0.70", rollover: "20%" },
  plus: { name: "Plus", price: "$18", week: "132 credits", five: "$1.50", rollover: "40%" },
  max: { name: "Max", price: "$60", week: "440 credits", five: "$2.30", rollover: "60%" },
};
export type PlanId = keyof typeof plans;
export const isPlan = (p: unknown): p is PlanId => typeof p === "string" && Object.hasOwn(plans, p);

const console_ = "https://app.tenvor.io";

export function checkoutPage(id: PlanId): SitePage {
  const p = plans[id];
  const tabs = (Object.keys(plans) as PlanId[])
    .map(k => `<li><a href="/checkout?plan=${k}"${k === id ? ' aria-current="page"' : ""}>${plans[k].name}</a></li>`).join("");
  return {
    path: "/checkout",
    metaTitle: "Checkout",
    kicker: "Checkout",
    title: "Review your plan.",
    intro: "Purchases unavailable. Compare monthly prices, weekly allowances and rollover before subscriptions open.",
    toc: [],
    html: `<div class="s-ck">
<section class="s-card" aria-labelledby="ck-sum"><h2 id="ck-sum">Order summary</h2>
<ul class="s-tags s-ck-tabs" aria-label="Plan">${tabs}</ul>
<dl>
<div><dt>Plan</dt><dd>${p.name}</dd></div>
<div><dt>Price</dt><dd>${p.price} a month</dd></div>
<div><dt>Weekly allowance</dt><dd>${p.week}<span>per window</span></dd></div>
<div><dt>5-hour limit</dt><dd>${p.five} of that allowance</dd></div>
<div><dt>Windows per month</dt><dd>4</dd></div>
<div><dt>Rollover</dt><dd>${p.rollover} of unused credits</dd></div>
</dl>
<p><b>Top-up credits</b></p>
<small>When purchases open, a $10 top-up will add 250 credits.</small>
<ul>
<li>Each billing month has four equal windows of about a week each. Each starts with ${p.week}. You can use up to ${p.five} of the allowance in any five hours.</li>
<li>At the end of a window, ${p.rollover} of unused credits roll over. They expire 90 days after the window ends and have no cash value.</li>
<li>Your allowance covers every API key on your account, so it works in any app or coding agent that takes an OpenAI-compatible API, and in Work. Usage takes the week's allowance first, then rollover credit, then credit you have bought.</li>
<li>Chat messages draw on the allowance from the first message.</li>
</ul>
<dl>
<div><dt>Renews</dt><dd>every month, on the day you start<span>until you cancel</span></dd></div>
<div><dt>Total today</dt><dd><b>No charge</b></dd></div>
</dl>
<p><label><input type="checkbox" disabled> I agree to the <a href="/legal/terms">Terms</a> and the <a href="/legal/service-credits">refund policy</a>, and I understand the plan renews every month until I cancel.</label></p>
<p><b>Purchases unavailable</b></p>
<p><b>Alpha money-back guarantee.</b> If you are not satisfied, ask for a refund of the unused part of this month's plan, returned to the card you paid with. <a href="/legal/service-credits">Details</a></p>
</section>
<section class="s-card" aria-labelledby="ck-pay"><h2 id="ck-pay">Payment</h2>
<p><b>Purchases unavailable.</b> Clerk will manage subscriptions when purchases open.</p>
<div class="s-row"><a class="s-btn s-btn--accent" href="${console_}">Sign up</a><a class="s-btn" href="${console_}">Sign in</a></div>
<p><a href="/pricing">Back to the plans</a></p>
<p class="s-k">Card payments</p>
<small>Stripe will process card payments. Tenvor does not receive your full card number.</small>
</section>
</div>`,
  };
}
