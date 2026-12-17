import { smallModelMinimum, smallModelRates } from "../pricing";
import type { DocPage, NavLink } from "./types";

type Model = keyof typeof smallModelRates;

type Reference = {
  path: string;
  title: string;
  intro: string;
  endpoint: string;
  body: { model: Model } & Record<string, string | string[]>;
  variant?: Model;
  fields: [string, string][];
  response: string;
  example?: object;
  voices?: string;
  prev: NavLink;
  next: NavLink;
};

function sample(label: string, source: string) {
  const escaped = source.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const code = escaped.split("\n").map(line => `<span class="d-l">${line}</span>`).join("\n");
  return `<figure class="d-example d-terminal" data-copy-example data-copied="Copied.">
<figcaption class="d-terminal-bar"><span class="d-terminal-title">${label}</span>
<button class="d-copy-command" type="button" aria-label="Copy ${label}" hidden>Copy</button></figcaption>
<pre tabindex="0" aria-label="${label}"><code>${code}</code></pre>
<p class="d-copy-status" role="status"></p></figure>`;
}

function requests({ endpoint, body }: Reference) {
  const url = `https://orchestrator.tenvor.io${endpoint}`;
  const audio = body.model === "tenvor-voice";
  // The examples use the same strings and lists in JSON and Python.
  const json = JSON.stringify(body, null, 2);
  const curl = `curl --fail ${url} \\
  -H "Authorization: Bearer $TENVOR_API_KEY" \\
  -H "Content-Type: application/json" \\
  ${audio ? "--output speech.wav " : ""}-d '${json}'`;
  const python = `import os
import requests

key = os.environ["TENVOR_API_KEY"]
response = requests.post(
    "${url}",
    headers={"Authorization": f"Bearer {key}"},
    json=${JSON.stringify(body, null, 4).replaceAll("\n", "\n    ")},
)
response.raise_for_status()
${audio ? 'with open("speech.wav", "wb") as audio:\n    audio.write(response.content)' : "print(response.json())"}`;
  return sample("curl", curl) + sample("Python · requests", python);
}

export function smallModelPage(ref: Reference): DocPage {
  const { path, title, intro, endpoint, body, variant, fields, response, example, voices, prev, next } = ref;
  const models = variant ? [body.model, variant] : [body.model];
  const rule = variant
    ? `Use <code>${body.model}</code>. The larger 4B variant <code>${variant}</code> is capacity-limited. It may return <code>503 model_unavailable</code> at no charge.`
    : `Use <code>${body.model}</code>.`;
  const rows = [["model", rule], ...fields];
  const sections = [
    {
      id: "endpoint", label: "Endpoint and key",
      html: `<dl class="d-tc-rows d-facts">
<div><dt>Base URL</dt><dd><code>https://orchestrator.tenvor.io/v1</code></dd></div>
<div><dt>Endpoint</dt><dd><code>POST ${endpoint}</code></dd></div>
<div><dt>Header</dt><dd><code>Authorization: Bearer $TENVOR_API_KEY</code></dd></div>
<div><dt>Body</dt><dd><code>Content-Type: application/json</code></dd></div></dl>
<p>Set <code>TENVOR_API_KEY</code> to your <a href="https://app.tenvor.io/console?view=keys">Console</a> key.
See <a href="/docs/models-and-limits#small-models">how to read model IDs</a>.</p>`,
    },
    {
      id: "request", label: "The request",
      html: `<div class="d-tbl"><table><caption>Request fields</caption>
<thead><tr><th scope="col">Field</th><th scope="col">Rule</th></tr></thead>
<tbody>${rows.map(([field, rule]) => `<tr><td data-label="Field"><code>${field}</code></td><td data-label="Rule">${rule}</td></tr>`).join("\n")}</tbody></table></div>
${requests(ref)}`,
    },
    {
      id: "response", label: "The response",
      html: `<p>${response}</p>${example ? sample("200 OK · excerpt", JSON.stringify(example, null, 2)) : ""}`,
    },
    ...(voices ? [{ id: "voices", label: "Voice IDs", html: voices }] : []),
    {
      id: "price", label: "Price",
      html: `<dl class="d-tc-rows d-facts">
${models.map(id => `<div><dt><code>${id}</code></dt><dd>${smallModelRates[id]}</dd></div>`).join("\n")}
<div><dt>Minimum</dt><dd>${smallModelMinimum} per billable request</dd></div></dl>
<p><a href="https://orchestrator.tenvor.io/api/catalog/utility"><code>GET /api/catalog/utility</code></a> lists the small models and prices. No key is needed. <code>GET /v1/models</code> lists chat models only.</p>`,
    },
    {
      id: "errors", label: "Errors",
      html: `<div class="d-tbl"><table><caption>Errors from the API</caption>
<thead><tr><th scope="col">Status</th><th scope="col">Meaning</th></tr></thead>
<tbody>
<tr><td>401</td><td>Missing API key.</td></tr>
<tr><td>402</td><td>Not enough credits.</td></tr>
<tr><td>429</td><td>You reached a request limit.</td></tr>
<tr><td>503</td><td><code>model_unavailable</code>. No capacity for this model right now. Nothing was charged.</td></tr>
</tbody></table></div>`,
    },
  ];
  return {
    path, kicker: "Documentation · Reference", title, intro, actions: [], prev, next,
    toc: sections.map(({ id, label }) => ({ href: `#${id}`, label })),
    html: sections.map(({ id, label, html }) =>
      `<section id="${id}" aria-labelledby="${id}-h"><h2 id="${id}-h">${label}</h2>\n${html}</section>`
    ).join("\n"),
  };
}
