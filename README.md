# ICTPRG302 Python Labs (React)

A React + Vite version of the labs in `../ICTPRG302-Python-Labs`. The home page and every lab are React: the
six course labs (Practice, Selection, Loops, Data Types & Strings, Lists, File) and the labs that exist only
here: **Plan It, Code It** (see below) and Practice 1 and 2.

```sh
npm install
npm run dev        # http://localhost:5173/ (home page)
npm run build      # static site in docs/ (GitHub Pages publishes it; or upload docs/ to a website or LMS)
npm run check      # check every React lab's content: answers, solutions, tooltips (no browser needed)
npm run sync       # refresh the home page lab list from the original course
```

Run `npm run check` after editing a lab's `content.js`. It lists anything a student couldn't finish
(a wrong answer, a model solution that fails its own check, a line without a tooltip).

The site is one React app (`index.html` → `src/main.jsx`). React Router picks the page from the address after
`#`: `#/` is the home page, `#/loops-lab` a lab, `#/loops-lab/while-loops/w3` one activity (`.../build` for a
topic's challenges). Hash addresses need no server set-up, so `docs/` works on GitHub Pages, an LMS, or any
folder. Each lab is a separate chunk that loads when it's first opened. Progress is saved under the same
localStorage keys as the original pages.

`docs/` is committed, so GitHub Pages can publish it straight from the branch (Settings → Pages → Deploy from
a branch → `main`, folder `/docs`). Run `npm run build` and commit `docs/` whenever you change the site.

## Where things live

| To change | Edit |
|---|---|
| Which labs exist and their addresses | `src/labs/index.js` (one entry per lab); routes are in `src/main.jsx` |
| Questions, programs, flowcharts, challenges | `src/labs/<lab>/content.js` |
| Topic intros, activity titles and order | `topics` in the same `content.js` |
| How an activity type behaves | `src/activities/*.jsx` (the `kind` in content.js picks the component) |
| A lab's one-off activities (Practice and Selection labs) | `src/labs/<lab>/custom.jsx`, by activity id (content.js has `{ kind: "<id>", data: null }` for each) |
| Colours and layout | `src/styles.css` (copied from the original page) |
| The lab frame: top bar, sidebar of contents, Print & reset menu, previous/next | `src/components/Shell.jsx` (used by `src/LabPage.jsx` and the Plan It, Code It lab) |
| The Python simulator | `src/lib/python.js` |
| What the hover tooltip says about a line of code | `src/lib/explain.js` (Python and pseudocode), used by every lab |
| The help shown when a student's code has an error | `src/lib/errorHelp.js` (tested by `npm run check`) |
| How a "Code it here" challenge is checked | `check:` on the challenge in `content.js` (helpers in `src/lib/checks.js`) |
| Home page layout and wording | `src/home/Home.jsx`, `src/home/home.css` |
| The colour theme button (System / Light / Dark) | `src/lib/theme.js`; the button is `src/components/ThemeToggle.jsx` |
| Home page lab list, outcomes, slides | rebuild the original course, then `node tools/sync-home.mjs` |

## Porting another lab

Every course lab is ported. If the original course gains a lab, `npm run sync` lists it as MISSING. Then:

1. `node tools/extract-lab.mjs <lab>` writes `src/labs/<lab>/content.js` from the original page.
   Activities the page builds with a one-off script come out as `{ kind: "<id>", data: null }`.
2. Copy `src/labs/loops-lab/lab.jsx` for the new lab and add it to `LAB_PAGES` in `src/labs/index.js`.
   For one-off activities, copy `src/labs/selection-lab/lab.jsx` instead and write them in
   `src/labs/<lab>/custom.jsx`.
3. Any activity `kind` that isn't in `src/activities/index.js` yet needs a component. The original page's
   `make<Kind>` function is the spec.

## Code it here

Each topic's micro:bit challenges can be coded on the page (`src/components/CodeLab.jsx`). When a
program finishes, the challenge's `check(run)` gets a record of what it did (text shown, images,
prints, button presses, `input()` answers, LEDs left on, the source) and returns `null` for a pass
or a one-line hint. Code and passes are saved under `ictprg302-<lab>-code`. "Reset my progress"
clears the passes but keeps students' code.

## Plan It, Code It

Lab 7, at `#/plan-code-lab`. Students take a client brief through five steps: inputs / processing /
outputs, pseudocode, a flowchart they build shape by shape, micro:bit Python, and a test table. There are three
scenarios (cinema tickets, canteen till, PIN locker), each in the sidebar with its five steps.

| To change | Edit |
|---|---|
| A brief, its model answers, hints or tests | `src/labs/plan-code-lab/scenarios.js` |
| The pseudocode and flowchart checklists, running tests, the hand-in text | `src/labs/plan-code-lab/logic.js` |
| How the flowchart is drawn | `src/labs/plan-code-lab/Flowchart.jsx` |
| The page and its five steps | `src/labs/plan-code-lab/PlanCodeLab.jsx`, `plan-code.css` |
| Its card on the home page | `src/home/extraLabs.js` (not `labs.json`, which `npm run sync` rewrites) |

Code runs on the shared interpreter in `src/lib/python.js`, and errors get the same help as the other labs.
`npm run check` confirms each model pseudocode and flowchart passes its own checklist, and that each model
solution shows the expected result for every test. Students' work is saved under `ictprg302-plan-code-lab`.
Finished steps are saved under `ictprg302-plan-code-progress` as `<scenario>-<step>`, which the home page reads.
