/* Bring the home page's lab list over from the original course.

Usage (from this folder):
    node tools/sync-home.mjs

Copies the lab list (titles, outcomes, slides, topics, activities) that build_course.py embedded
in ../ICTPRG302-Python-Labs/index.html into src/home/labs.json, then lists each lab. Every lab is
a React lab in src/labs/; one that isn't yet gets a warning, because its home page link won't work
until it's ported and listed in src/labs/index.js (see "Porting another lab" in the README).

Run it again after rebuilding the original course.
*/
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.resolve(ROOT, "../ICTPRG302-Python-Labs");

const home = fs.readFileSync(path.join(SRC, "index.html"), "utf8");
const m = home.match(/\n\s*const LABS = (\[.*\]);\n/);
if (!m) { console.error("Couldn't find `const LABS = [...]` in the original index.html. Run build_course.py there first."); process.exit(1); }
const labs = JSON.parse(m[1]);

fs.mkdirSync(path.join(ROOT, "src", "home"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "src", "home", "labs.json"), JSON.stringify(labs, null, 2) + "\n");
console.log(`Wrote src/home/labs.json: ${labs.length} labs`);

let missing = 0;
for (const lab of labs) {
  if (fs.existsSync(path.join(ROOT, "src", "labs", lab.folder, "lab.jsx"))) { console.log(`react   ${lab.folder}`); continue; }
  missing++;
  console.log(`MISSING ${lab.folder}: no src/labs/${lab.folder}/lab.jsx yet, so its home page link won't work. Port it with tools/extract-lab.mjs.`);
}
if (missing) process.exitCode = 1;
