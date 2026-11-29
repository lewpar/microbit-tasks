import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Board from "../components/Board.jsx";
import ThemeToggle from "../components/ThemeToggle.jsx";
import { useRunner } from "../components/ui.jsx";
import { ignoreCancel } from "../lib/microbit.js";
import EXTRA_LABS from "./extraLabs.js";
import COURSE_LABS from "./labs.json";
import "./home.css";

// Every lab, in course order (also used for each lab page's tab title and icon)
export const LABS = [...COURSE_LABS, ...EXTRA_LABS];
const NUMBER_WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

function doneSet(lab) {
  try { return new Set(JSON.parse(localStorage.getItem(lab.key) || "[]")); } catch (e) { return new Set(); }
}
// The first unfinished activity, so "Continue" can open the right topic.
function nextUp(lab, done) {
  for (const t of lab.topics) for (const a of t.acts) if (!done.has(a.id)) return { topic: t, act: a };
  return null;
}
function readState() {
  return LABS.map((lab, i) => {
    const done = doneSet(lab);
    const n = lab.ids.filter(id => done.has(id)).length, total = lab.ids.length;
    return { lab, i, done, n, total, pct: Math.round(100 * n / total), next: nextUp(lab, done) };
  });
}

// The address of a lab, a topic in it, or one activity: /loops-lab/while-loops/w3
// (Plan It, Code It names its steps without the scenario prefix)
function actHref(lab, topic, act) {
  if (!topic) return `/${lab.folder}`;
  const base = `/${lab.folder}/${topic.id}`;
  if (!act) return base;
  if (lab.folder === "plan-code-lab") return `${base}/${act.id.slice(topic.id.length + 1)}`;
  return `${base}/${act.id}`;
}

export default function Home() {
  const [state, setState] = useState(readState);
  const [query, setQuery] = useState("");
  const search = useRef(null);

  // Progress changes in the labs: re-read it when the browser shows a cached copy of this page
  // (Back button) or another tab saves progress.
  useEffect(() => {
    const onShow = e => { if (e.persisted) setState(readState()); };
    const onStorage = e => { if (!e.key || /^ictprg302-.*-progress$/.test(e.key)) setState(readState()); };
    window.addEventListener("pageshow", onShow);
    window.addEventListener("storage", onStorage);
    return () => { window.removeEventListener("pageshow", onShow); window.removeEventListener("storage", onStorage); };
  }, []);

  // Press / anywhere to jump to the search box
  useEffect(() => {
    const onKey = e => {
      if (e.key !== "/" || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
      e.preventDefault(); search.current.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const all = state.reduce((s, x) => s + x.total, 0), allDone = state.reduce((s, x) => s + x.n, 0);
  const pct = all ? Math.round(100 * allDone / all) : 0;
  const resume = state.find(x => x.next);
  let cont;
  if (!resume) cont = { where: "Every activity is done. Review any lab below.", text: "Review Lab 1 →", href: actHref(LABS[0]) };
  else if (allDone === 0) cont = { where: `Lab 1 · ${resume.lab.title}`, text: "Start →", href: actHref(resume.lab), first: true };
  else cont = { where: `Lab ${resume.i + 1} · ${resume.lab.title.replace(/ Lab$/, "")} → ${resume.next.topic.title} → ${resume.next.act.title}`, text: "Continue →", href: actHref(resume.lab, resume.next.topic, resume.next.act) };

  return <div className="home">
    <header className="home-top">
      <div className="home-top-inner">
        <Link className="logo" to="/" onClick={() => window.scrollTo({ top: 0 })}><span className="logo-mark" aria-hidden="true">py</span><span>Python labs</span></Link>
        <label className="search">
          <span className="sr-only">Search activities</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
          <input ref={search} type="search" placeholder="Search activities: range, bug, flowchart…" value={query} onChange={e => setQuery(e.target.value)} />
          <kbd aria-hidden="true">/</kbd>
        </label>
        <ThemeToggle />
      </div>
    </header>

    <main className="wrap">
      {query.trim() && <Finder state={state} query={query} setQuery={setQuery} />}

      <section className="hero">
        <div className="hero-card">
          <p className="eyebrow">ICTPRG302 · micro:bit · Python</p>
          <h1>Python labs</h1>
          <p className="lead">{NUMBER_WORDS[LABS.length] || LABS.length} hands-on labs that follow the course slides, from your first variable to saving data in files{EXTRA_LABS.length ? ", then planning and testing a whole program from a client brief" : ""}. Every activity runs in a micro:bit simulator on the page.</p>
          <div className="resume">
            <div>
              <p className="eyebrow">{cont.first ? "Start here" : "Pick up where you left off"}</p>
              <p className="resume-where">{cont.where}</p>
            </div>
            <Link className="btn primary" to={cont.href}>{cont.text}</Link>
          </div>
          <div className="overall">
            <div className="bar" role="progressbar" aria-label="Course progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow={pct}><i style={{ width: pct + "%" }} /></div>
            <span>{allDone} of {all} activities done ({pct}%)</span>
          </div>
          <details className="how">
            <summary>How each lab works</summary>
            <ol>
              <li><b>Learn the idea.</b> Each topic opens with a short explanation of the Python you need.</li>
              <li><b>Practise it.</b> Predict, trace, build and fix programs. The simulator shows the display, variables and output as the code runs.</li>
              <li><b>Check yourself.</b> Finish each topic with a quiz and a "Spot the bug" round. Activities are marked Done as you finish them.</li>
              <li><b>Take it to the board.</b> Challenges give you starter code to code on the page and try on a real micro:bit. Print your results to hand in.</li>
            </ol>
          </details>
        </div>
        <HeroBoard />
      </section>

      <section className="labs" aria-labelledby="labs-h">
        <div className="labs-head">
          <h2 id="labs-h">All labs</h2>
          <p className="note">Open "What's inside" on a card for its outcomes, slides and topics.</p>
        </div>
        <div className="lab-grid">
          {state.map(s => <LabCard key={s.lab.folder} {...s} />)}
        </div>
      </section>
    </main>

    <footer>No sign-in needed. Progress is saved in the browser you use, so it won't follow you to another computer. Inside a lab, <b>Print &amp; reset</b> (top right) prints your results or starts that lab again.</footer>
  </div>;
}

function LabCard({ lab, i, done, n, total, pct, next }) {
  const href = actHref(lab);
  const prev = i > 0 ? LABS[i - 1] : null;
  const hid = lab.folder + "-h";
  const complete = n === total;
  return (
    <article className={"lab-card" + (complete ? " is-done" : "")} id={lab.folder} aria-labelledby={hid}>
      <div className="lab-card-head">
        <img src={lab.icon} alt="" />
        <div>
          <p className="step">Lab {i + 1}</p>
          <h3 id={hid}><Link to={href}>{lab.title}</Link></h3>
        </div>
        {complete && <span className="done-txt">✓ Done</span>}
      </div>
      <p className="lab-blurb">{lab.blurb}</p>
      <div className="lab-progress">
        <div className="bar" aria-hidden="true"><i style={{ width: pct + "%" }} /></div>
        <span>{n}/{total}</span>
      </div>
      <div className="lab-actions">
        {n > 0 && next
          ? <Link className="btn primary" to={actHref(lab, next.topic, next.act)}>Continue →</Link>
          : <Link className={"btn" + (n === 0 ? " primary" : "")} to={href}>{complete ? "Review" : "Open"} →</Link>}
      </div>
      <details className="inside">
        <summary>What's inside: {plural(lab.topics.length, "topic", "topics")}</summary>
        <div className="inside-body">
          <div><h4>By the end you can</h4><ul className="outcomes">{lab.outcomes.map((o, k) => <li key={k}>{o}</li>)}</ul></div>
          <div><h4>Matching slides</h4><div className="chips">{lab.slides.map(s => <span key={s}>{s}</span>)}</div></div>
          <div><h4>Before you start</h4><p className="note">{lab.before ? lab.before : prev ? `This lab builds on the ${prev.title}. Finish that first if you're new to these ideas.` : "No experience needed. This is the place to start."}</p></div>
          <div>
            <h4>Topics</h4>
            <ol className="topic-list">
              {lab.topics.map(t => (
                <li key={t.id}>
                  <details>
                    <summary><Link to={actHref(lab, t)}>{t.title}</Link> <span className="count">{t.acts.filter(a => done.has(a.id)).length}/{t.acts.length}</span></summary>
                    {/* leads come from the lab pages and can contain <code> */}
                    <p className="lead" dangerouslySetInnerHTML={{ __html: t.lead }} />
                    <ol className="acts">
                      {t.acts.map(a => {
                        const d = done.has(a.id);
                        return (
                          <li key={a.id} className={d ? "is-done" : ""}>
                            <span className="dot" aria-hidden="true" />
                            <Link className="t" to={actHref(lab, t, a)}><small>{a.tag}</small>{a.title}</Link>
                            <span className="s">{d ? "Done" : "To do"}</span>
                          </li>
                        );
                      })}
                    </ol>
                  </details>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </details>
    </article>
  );
}

/* ---------- a micro:bit to play with ---------- */
const PICTURES = ["HEART", "HAPPY", "SURPRISED", "DIAMOND", "ARROW_E", "SAD"];
const MESSAGES = ["Hi!", "Python", "micro:bit"];

function HeroBoard() {
  const R = useRunner();
  const board = useRef(null);
  const [code, setCode] = useState('display.scroll("PY")');
  const pic = useRef(-1), msg = useRef(-1), drawing = useRef(new Set());

  async function play(fn) {
    R.stop();
    const s = R.start();
    try { await fn(s); } catch (e) { ignoreCancel(e); }
  }
  useEffect(() => {
    play(async s => {
      await board.current.scroll("PY", s, 110);
      if (!s.live) return;
      board.current.show("HAPPY"); setCode("display.show(Image.HAPPY)");
    });
  }, []); // run once, on the first visit to the page

  function showNext() {
    R.stop(); drawing.current.clear();
    pic.current = (pic.current + 1) % PICTURES.length;
    board.current.show(PICTURES[pic.current]);
    setCode(`display.show(Image.${PICTURES[pic.current]})`);
  }
  function scrollNext() {
    drawing.current.clear();
    msg.current = (msg.current + 1) % MESSAGES.length;
    const text = MESSAGES[msg.current];
    setCode(`display.scroll("${text}")`);
    play(s => board.current.scroll(text, s));
  }
  function draw(i) {
    if (!drawing.current.size) { R.stop(); board.current.clear(); }
    const d = drawing.current;
    if (d.has(i)) d.delete(i); else d.add(i);
    board.current.toggle(i);
    const x = i % 5, y = Math.floor(i / 5);
    setCode(`display.set_pixel(${x}, ${y}, ${d.has(i) ? 9 : 0})`);
  }
  function clear() { R.stop(); drawing.current.clear(); board.current.clear(); setCode("display.clear()"); }

  return (
    <aside className="play" aria-label="Try the micro:bit">
      <Board ref={board} onLed={draw} onA={showNext} onB={scrollNext} />
      <pre className="play-code" aria-live="polite"><code>{code}</code></pre>
      <p className="play-help">
        <b>Try it:</b> press <kbd>A</kbd> for a picture, <kbd>B</kbd> to scroll a message, or click the LEDs to draw.
        {" "}<button type="button" className="linkish" onClick={clear}>Clear</button>
      </p>
    </aside>
  );
}

/* ---------- search results for the box in the top bar ---------- */
const FILTERS = [["all", "All"], ["todo", "To do"], ["done", "Done"]];
const SHOW = 8;

function Finder({ state, query, setQuery }) {
  const [filter, setFilter] = useState("all");
  const [more, setMore] = useState(false);

  const rows = useMemo(() => state.flatMap(({ lab, i, done }) => lab.topics.flatMap(t => t.acts.map(a => ({
    lab, i, topic: t, act: a, done: done.has(a.id),
    text: [a.title, a.brief, t.title, lab.title, a.tag].join(" ").toLowerCase()
  })))), [state]);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matching = rows.filter(r => words.every(w => r.text.includes(w)));
  const hits = matching.filter(r => filter === "all" || (filter === "done") === r.done);
  const counts = { all: matching.length, todo: matching.filter(r => !r.done).length, done: matching.filter(r => r.done).length };
  const shown = more ? hits : hits.slice(0, SHOW);

  return (
    <section className="finder" aria-labelledby="find-h">
      <div className="finder-head">
        <h2 id="find-h">Activities matching "{query.trim()}"</h2>
        <div className="seg" role="group" aria-label="Show">
          {FILTERS.map(([k, label]) => (
            <button key={k} type="button" aria-pressed={filter === k} onClick={() => { setFilter(k); setMore(false); }}>{label} <small>{counts[k]}</small></button>
          ))}
        </div>
        <button type="button" className="linkish" onClick={() => setQuery("")}>Clear search</button>
      </div>
      <p className="finder-count" aria-live="polite">{hits.length ? `${hits.length} ${hits.length === 1 ? "activity" : "activities"}`
        : filter === "done" && matching.length ? "None of these are marked Done yet."
        : filter === "todo" && matching.length ? "Nothing left to do here. Every match is Done!"
        : "No activities match. Try another word, for example range, bug or flowchart."}</p>
      <ol className="hits">
        {shown.map(r => (
          <li key={r.lab.folder + r.act.id} className={r.done ? "is-done" : ""}>
            <Link to={actHref(r.lab, r.topic, r.act)}>
              <span className="dot" aria-hidden="true" />
              <span className="hit-main">
                <span className="hit-title">{r.act.title}</span>
                <span className="hit-where">Lab {r.i + 1} · {r.lab.title.replace(/ Lab$/, "")} · {r.topic.title}</span>
                <span className="hit-brief">{r.act.brief}</span>
              </span>
              <span className="hit-status">{r.done ? "Done" : "To do"}</span>
            </Link>
          </li>
        ))}
      </ol>
      {hits.length > SHOW && <button type="button" className="btn" onClick={() => setMore(!more)}>{more ? "Show fewer" : `Show all ${hits.length}`}</button>}
    </section>
  );
}
