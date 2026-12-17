import { smallModelPage } from "./small-model";

const voices: [string, string[], string[]][] = [
  ["American English",
    ["af_alloy", "af_aoede", "af_bella", "af_heart", "af_jessica", "af_kore", "af_nicole", "af_nova", "af_river", "af_sarah", "af_sky"],
    ["am_adam", "am_echo", "am_eric", "am_fenrir", "am_liam", "am_michael", "am_onyx", "am_puck", "am_santa"],
  ],
  ["British English",
    ["bf_alice", "bf_emma", "bf_isabella", "bf_lily"],
    ["bm_daniel", "bm_fable", "bm_george", "bm_lewis"],
  ],
  ["Spanish",
    ["ef_dora"],
    ["em_alex", "em_santa"],
  ],
  ["French",
    ["ff_siwis"],
    [],
  ],
  ["Hindi",
    ["hf_alpha", "hf_beta"],
    ["hm_omega", "hm_psi"],
  ],
  ["Italian",
    ["if_sara"],
    ["im_nicola"],
  ],
  ["Japanese",
    ["jf_alpha", "jf_gongitsune", "jf_nezumi", "jf_tebukuro"],
    ["jm_kumo"],
  ],
  ["Brazilian Portuguese",
    ["pf_dora"],
    ["pm_alex", "pm_santa"],
  ],
  ["Mandarin Chinese",
    ["zf_xiaobei", "zf_xiaoni", "zf_xiaoxiao", "zf_xiaoyi"],
    ["zm_yunjian", "zm_yunxi", "zm_yunxia", "zm_yunyang"],
  ],
];

function ids(list: string[]) {
  return list.map(id => `<code>${id}</code>`).join(" ") || "None";
}

export default smallModelPage({
  path: "/docs/api/audio-speech",
  title: "Text-to-speech API",
  intro: "Turn text into a WAV file with one of 54 voices.",
  endpoint: "/v1/audio/speech",
  body: {
    model: "tenvor-voice",
    input: "Hello from Tenvor.",
    voice: "af_heart",
    response_format: "wav",
  },
  fields: [
    ["input", "The text to read aloud, up to 4,096 characters. Voices speak English in this release: text with letters outside the Latin script is refused with <code>unsupported_script</code>."],
    ["voice", 'A <a href="#voices">voice ID</a> such as <code>af_heart</code>.'],
    ["response_format", "Use <code>wav</code> for WAV audio."],
  ],
  response: `<code>200 OK</code> returns <code>audio/wav</code>. Both examples save the audio as <code>speech.wav</code>.
    Listen to <code>af_heart</code> say “Hello from Tenvor.” or <a href="/audio/af_heart.wav" download>download the WAV file (85 KB)</a>.<br>
    <audio controls preload="none" aria-label="Hello from Tenvor in af_heart" src="/audio/af_heart.wav"></audio>`,
  voices: `<p>The first letter gives the voice's language. The second is <code>f</code> for female or <code>m</code> for male. In this release every voice reads English, so the language shapes the accent, not the words.</p>
<div class="d-tbl"><table><caption>All 54 voices for tenvor-voice</caption>
<thead><tr><th scope="col">Language</th><th scope="col">Female</th><th scope="col">Male</th></tr></thead>
<tbody>${voices.map(([language, female, male]) =>
  `<tr><th scope="row">${language}</th><td>${ids(female)}</td><td>${ids(male)}</td></tr>`
).join("\n")}</tbody></table></div>`,
  prev: { href: "/docs/api/classifications", label: "Classifications" },
  next: { href: "/docs/models-and-limits", label: "Models and limits" },
});
