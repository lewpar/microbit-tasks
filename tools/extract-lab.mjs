/* Pull one lab's content out of the original single-file page and write it as a React data module.

Usage (from this folder):
    node tools/extract-lab.mjs loops-lab
        Reads ../ICTPRG302-Python-Labs/loops-lab/index.html (or, without that folder, the copy in
        public/loops-lab/) and writes src/labs/loops-lab/content.js.
    node tools/extract-lab.mjs loops-lab --out some/folder
        Writes some/folder/content.js instead (for checking a lab without starting its port).

The activity data (rounds, quizzes, flowcharts, challenges) is copied as written, so it keeps
its helper calls (P_, D_, W_ ...). Topic intros and activity titles come from the page's HTML.
Activities the page builds with its own one-off script instead of a make<Kind> call get
{ kind: "<id>", data: null }: the lab supplies a component for each in its own custom.jsx.
Run it once per lab when porting; after that, edit content.js directly.
*/
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const COURSE = path.resolve(ROOT, "../ICTPRG302-Python-Labs");

const slug = process.argv[2];
if (!slug) { console.error("Usage: node tools/extract-lab.mjs <lab-folder>"); process.exit(1); }
const SRC = fs.existsSync(path.join(COURSE, slug, "index.html")) ? COURSE : path.join(ROOT, "public");
const html = fs.readFileSync(path.join(SRC, slug, "index.html"), "utf8");

const fail = msg => { console.error(`${slug}: ${msg}`); process.exit(1); };
const unesc = s => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
const text = s => unesc((s || "").replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
const inner = (src, re) => { const m = src.match(re); return m ? m[1] : null; };

/* ---------- page meta ---------- */
const brand = text(inner(html, /<div class="brand"><h1>([\s\S]*?)<\/h1>/) || fail("no brand"));
const key = inner(html, /const KEY = "([^"]+)"/) || fail("no progress KEY");
const chKey = inner(html, /const CH_KEY = "([^"]+)"/);
const next = html.match(/<a class="next-lab" href="([^"]+)">([\s\S]*?)<\/a>/);
// Some labs write TOPICS with bare keys ({ selection: [...] }), so quote them before parsing (as build_course.py does)
const topicsSrc = inner(html, /const TOPICS = (\{[^\n]+\});/) || fail("no TOPICS");
const topicsOrder = JSON.parse(topicsSrc.replace(/([{,]\s*)([a-z][a-z-]*)(\s*:)/g, '$1"$2"$3'));
const psExtra = inner(html, /\n(\[[^\n]*\])\.forEach\(k => PS_KEYWORDS\.add\(k\)\);/);
const tabLabels = {};
for (const m of html.matchAll(/<button class="tab"[^>]*data-topic="([^"]+)">([^<]+)</g)) tabLabels[m[1]] = m[2].trim();

/* ---------- topics and activity headers ---------- */
const topics = [];
for (const m of html.matchAll(/<section class="topic" id="([^"]+)"[^>]*>([\s\S]*?)\n<\/section>/g)) {
  const [, id, body] = m;
  // The intro runs from its <div> to the first activity (some intros have a list of key code lines, some don't)
  const introAt = body.indexOf('<div class="intro">');
  if (introAt < 0) fail(`no intro in ${id}`);
  const intro = body.slice(introAt, body.indexOf("<article", introAt));
  const acts = [...body.matchAll(/<article class="act" data-act="([^"]+)">([\s\S]*?)<\/article>/g)].map(([, aid, a]) => {
    const act = {
      id: aid,
      tag: text(inner(a, /<p class="act-tag">([\s\S]*?)<\/p>/)),
      title: text(inner(a, /<h3>([\s\S]*?)<\/h3>/)),
      brief: text(inner(a, /<p class="brief">([\s\S]*?)<\/p>/))
    };
    const lbl = inner(a, /<span class="lbl">([^<]+)<\/span>/);
    if (lbl) act.roundLabel = lbl;
    const nxt = inner(a, /data-next[^>]*>([^<]+)<\/button>/);
    if (nxt) act.nextLabel = unesc(nxt).trim();
    return act;
  });
  const real = body.match(/<section class="real" aria-labelledby="([^"]+)">([\s\S]*?)<\/section>/);
  const topic = {
    id,
    label: tabLabels[id] || id,
    eyebrow: text(inner(intro, /<p class="eyebrow">([\s\S]*?)<\/p>/)),
    title: text(inner(intro, /<h2>([\s\S]*?)<\/h2>/)),
    lead: text(inner(intro, /<p class="lead">([\s\S]*?)<\/p>/)),
    // The original intro's list of key code lines is left out: the React labs explain every line in a hover tooltip instead
    acts
  };
  if (real) topic.real = {
    key: inner(real[2], /data-challenges="([^"]+)"/),
    title: text(inner(real[2], /<h3[^>]*>([\s\S]*?)<\/h3>/)),
    intro: text(inner(real[2], /<p class="real-intro">([\s\S]*?)<\/p>/))
  };
  const want = topicsOrder[id] || fail(`topic ${id} not in TOPICS`);
  if (want.join() !== acts.map(a => a.id).join()) fail(`activity order in ${id} doesn't match TOPICS`);
  topics.push(topic);
}

/* ---------- activity data: every make<Kind>($('[data-act="id"]'), DATA, "id", ...extra); ---------- */
// Read one JavaScript expression from src at i, stopping at a top-level "," or ")" (strings, comments and brackets skipped)
function readExpr(src, i) {
  const start = i;
  let depth = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === '"' || c === "'" || c === "`") {
      i++;
      while (i < src.length && src[i] !== c) { if (src[i] === "\\") i++; i++; }
    } else if (c === "/" && src[i + 1] === "/") { while (i < src.length && src[i] !== "\n") i++; continue; }
    else if (c === "/" && src[i + 1] === "*") { i = src.indexOf("*/", i + 2) + 1; }
    else if ("([{".includes(c)) depth++;
    else if (")]}".includes(c)) { if (depth === 0) break; depth--; }
    else if ((c === "," || c === ";") && depth === 0) break;
    i++;
  }
  return { text: src.slice(start, i).trim(), end: i };
}
const kinds = {}, entries = {};
for (const m of html.matchAll(/^\s*make(\w+)\(\$\('\[data-act="([^"]+)"\]'\), /gm)) {
  const [, kind, id] = m;
  const args = [];
  let i = m.index + m[0].length;
  for (;;) {
    const a = readExpr(html, i);
    args.push(a.text);
    i = a.end;
    if (html[i] === ")") break;
    i++; // past the comma
  }
  if (args[1] !== `"${id}"`) fail(`make${kind} for ${id} doesn't pass "${id}" as its id`);
  kinds[id] = kind;
  const data = args[0].replace(/\n/g, "\n  ");
  entries[id] = `  ${id}: { kind: "${kind}", data: ${data}${args.length > 2 ? `, extra: [${args.slice(2).join(", ")}]` : ""} }`;
}
const allIds = topics.flatMap(t => t.acts.map(a => a.id));
const custom = allIds.filter(id => !kinds[id] && new RegExp(`const root = \\$\\('\\[data-act="${id}"\\]'\\)`).test(html));
for (const id of allIds) if (!kinds[id] && !custom.includes(id)) fail(`no data for activity ${id}`);
let body = allIds.filter(id => kinds[id]).map(id => entries[id]).join(",\n");

// Page-level constants the data uses (const TYPES = [...];), copied in above the activities
const PAGE_ONLY = new Set(["MB_HEAD", "T_", "P_", "S_", "IO_", "D_", "J_", "W_", "CH_", "BRK", "EXIT_NO", "KEY", "CH_KEY", "TOPICS", "CANCEL", "BREAK", "IMAGES", "FONT", "DUNDER", "STR_METHODS", "LIST_METHODS", "FILE_METHODS", "BUILTINS", "CHALLENGES", "PS_KEYWORDS"]);
// (and constants those constants use), in page order
const defs = [];
for (const m of html.matchAll(/^const ([A-Z][A-Z0-9_]*) = /gm)) {
  if (PAGE_ONLY.has(m[1]) || defs.some(d => d.name === m[1])) continue;
  defs.push({ name: m[1], text: `const ${m[1]} = ${readExpr(html, m.index + m[0].length).text};` });
}
const used = new Set();
for (let grew = true; grew;) {
  grew = false;
  const src = body + defs.filter(d => used.has(d.name)).map(d => d.text).join("\n");
  for (const d of defs) if (!used.has(d.name) && new RegExp(`\\b${d.name}\\b`).test(src)) { used.add(d.name); grew = true; }
}
const consts = defs.filter(d => used.has(d.name)).map(d => d.text);

let challenges = "{}";
const chAt = html.search(/^const CHALLENGES = \{/m);
if (chAt > -1) challenges = readExpr(html, html.indexOf("{", chAt)).text;

const helpers = ["T_", "P_", "S_", "IO_", "D_", "J_", "W_", "CH_", "BRK", "EXIT_NO"].filter(h => new RegExp(`\\b${h}\\b`).test(body + consts.join("\n")));
const usesHead = /\bMB_HEAD\b/.test(body + consts.join("\n"));
// Some activities explain an answer with text built by a function that escapes HTML
const usesEsc = /\besc\(/.test(body + consts.join("\n"));
const meta = {
  slug,
  brand,
  title: brand.replace(/^ICTPRG302 /, ""),
  key,
  chKey,
  // The original page linked to ../<lab>/index.html; the app's address for that lab is /<lab> (/ for the home page)
  next: next ? { href: next[1].replace(/^\.\.\/(?:([^/]+)\/)?index\.html$/, (m, lab) => "/" + (lab || "")), label: text(next[2]) } : null,
  psKeywords: psExtra ? JSON.parse(psExtra) : []
};

const out = `// Content for the ${meta.title}.
// First generated from ${slug}/index.html by tools/extract-lab.mjs; edit this file directly from now on.
// Each activity is { kind, data }: kind picks the component in src/activities, data is its rounds or questions.
${helpers.length ? `import { ${helpers.join(", ")} } from "../../lib/flowchart.js";\n` : ""}${usesHead ? `import { MB_HEAD } from "../../lib/python.js";\n` : ""}${usesEsc ? `import { esc } from "../../lib/highlight.js";\n` : ""}
export const meta = ${JSON.stringify(meta, null, 2)};

export const topics = ${JSON.stringify(topics, null, 2)};

${consts.length ? consts.join("\n") + "\n\n" : ""}export const activities = {
${custom.map(id => `  ${id}: { kind: "${id}", data: null }, // built by this lab's custom.jsx`).join("\n")}${custom.length ? "\n" : ""}${body}
};

export const challenges = ${challenges};
`;
const outAt = process.argv.indexOf("--out");
const dest = outAt > -1 ? path.resolve(process.argv[outAt + 1]) : path.join(ROOT, "src", "labs", slug);
fs.mkdirSync(dest, { recursive: true });
fs.writeFileSync(path.join(dest, "content.js"), out);
console.log(`Wrote ${path.relative(ROOT, path.join(dest, "content.js"))} from ${path.relative(ROOT, SRC) || "."}: ${topics.length} topics, ${allIds.length} activities (${[...new Set(Object.values(kinds))].join(", ")})${custom.length ? `; one-off: ${custom.join(", ")}` : ""}`);
