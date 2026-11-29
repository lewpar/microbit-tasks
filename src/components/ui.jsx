import { createContext, forwardRef, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { hl, psHl } from "../lib/highlight.js";
import { runner } from "../lib/microbit.js";
import { CODE_HINT, useCodeLines } from "./Tooltip.jsx";

/* ---------- hooks ---------- */

// One cancellable timer per activity. R.start() gives { sleep, live }; R.stop() cancels every pending sleep.
export function useRunner() {
  const ref = useRef(null);
  if (!ref.current) ref.current = runner();
  useEffect(() => () => ref.current.stop(), []);
  return ref.current;
}

// Round-based activities: which round is showing, which are solved, and finishing when all are.
export function useRounds(count, onDone) {
  const [r, setR] = useState(0);
  const [solved, setSolved] = useState(() => new Set());
  const solve = useCallback(k => setSolved(prev => (prev.has(k) ? prev : new Set(prev).add(k))), []);
  useEffect(() => { if (solved.size === count) onDone(); }, [solved, count, onDone]);
  return { r, setR, solved, solve, last: r === count - 1 };
}

// The serial pane: text lines, error lines in red, and grey notes that explain a step but aren't output. Keeps the last MAX_SERIAL lines, so a program
// that prints forever doesn't slow the page down.
const MAX_SERIAL = 200;
const keepLast = l => (l.length > MAX_SERIAL ? l.slice(l.length - MAX_SERIAL) : l);
export function useSerial() {
  const [lines, setLines] = useState([]);
  const write = useCallback(text => setLines(l => keepLast([...l, { text }])), []);
  const writeErr = useCallback(text => setLines(l => keepLast([...l, { text, err: true }])), []);
  const writeNote = useCallback(text => setLines(l => keepLast([...l, { text, note: true }])), []);
  const clear = useCallback(() => setLines([]), []);
  return { lines, write, writeErr, writeNote, clear };
}

// Run cb when the topic holding this activity is hidden (the original pages reset a running activity then).
export function useOnHide(visible, cb) {
  const ref = useRef(cb);
  ref.current = cb;
  const was = useRef(visible);
  useEffect(() => {
    if (was.current && !visible) ref.current();
    was.current = visible;
  }, [visible]);
}

export function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
export const cx = (...c) => c.filter(Boolean).join(" ");

/* ---------- pieces ---------- */

/* ---------- the activity frame ----------
   Every activity has the same places for the same controls:
     header (top right)  the round control, "‹ Program 3 of 15 ›" with a dot per round   (RoundPills)
     strip (under it)    the question, the answer controls and the feedback               (Answer, Feedback)
     body                the code, the board and the panels, with run controls under the code (RunBar)
     footer              "2 of 15 solved" and the Next button                            (NextButton)
   Activities render these pieces wherever is convenient; each one puts itself in its place. */
const ActivityFrame = createContext(null);

// Renders children into one of the frame's places, or where they are when there's no frame (e.g. outside a lab)
function InPlace({ el, children }) {
  return el ? createPortal(children, el) : children;
}

export function Activity({ act, done, eyebrow, children }) {
  const [nav, setNav] = useState(null), [strip, setStrip] = useState(null), [foot, setFoot] = useState(null);
  const [round, setRound] = useState(null); // { cur, solved } from RoundPills, so Next knows whether this round is solved
  const [answer, setAnswer] = useState(false); // an Answer is showing, so feedback goes in the strip beside it
  const frame = { nav, strip, foot, round, setRound, answer, setAnswer };
  return (
    <article className="act" data-act={act.id}>
      <header className="act-head">
        <div className="act-title">
          <p className="act-tag">{eyebrow || act.tag}</p>
          <h2>{act.title}</h2>
          {act.brief && <p className="brief">{act.brief}</p>}
        </div>
        <div className="act-side">
          <span className={cx("status", done && "done")}>{done ? "Done" : "To do"}</span>
          <div className="act-nav" ref={setNav} />
        </div>
      </header>
      <div className="act-strip" ref={setStrip} />
      <ActivityFrame.Provider value={frame}>{children}</ActivityFrame.Provider>
      <footer className="act-foot" ref={setFoot} />
    </article>
  );
}

// Which round is showing: ‹ Program 3 of 15 › in the header, a dot per round (green when solved) that jumps to it,
// and "N of M solved" in the footer
export function RoundPills({ label = "Round", count, cur, solved, onPick }) {
  const frame = useContext(ActivityFrame);
  const name = label.toLowerCase();
  useEffect(() => { if (frame) frame.setRound({ cur, solved, label }); }, [cur, solved, label]); // eslint-disable-line react-hooks/exhaustive-deps
  return <>
    <InPlace el={frame && frame.nav}>
      <nav className="round-nav" aria-label={label + "s"}>
        <div className="round-box">
          <button className="round-step" type="button" aria-label={`Previous ${name}`} disabled={cur === 0} onClick={() => onPick(cur - 1)}>‹</button>
          <span className="round-now" aria-live="polite">{label} <b>{cur + 1}</b> <span>of {count}</span></span>
          <button className="round-step" type="button" aria-label={`Next ${name}`} disabled={cur === count - 1} onClick={() => onPick(cur + 1)}>›</button>
        </div>
        <span className="round-dots">
          {Array.from({ length: count }, (_, k) => (
            <button key={k} type="button" className={cx("round-dot", solved.has(k) && "ok")} aria-pressed={k === cur}
              aria-label={`${label} ${k + 1}${solved.has(k) ? ", solved" : ""}`} title={`${label} ${k + 1}`} onClick={() => onPick(k)} />
          ))}
        </span>
      </nav>
    </InPlace>
    <InPlace el={frame && frame.foot}>
      <span className="foot-count">{solved.size} of {count} solved</span>
    </InPlace>
  </>;
}

/* The question and how to answer it, in the strip under the header. step: the number in the circle;
   done: the answer is locked in (the circle shows a tick and the strip goes quiet). Feedback joins it there. */
export function Answer({ label, step = 1, done, children }) {
  const frame = useContext(ActivityFrame);
  useEffect(() => {
    if (!frame) return undefined;
    frame.setAnswer(true);
    return () => frame.setAnswer(false);
  }, [frame && frame.setAnswer]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <InPlace el={frame && frame.strip}>
      <div className={cx("answer-row", done && "done")}>
        <span className="step-num" aria-hidden="true">{done ? "✓" : step}</span>
        {label && <span className="answer-q">{label}</span>}
        {children}
      </div>
    </InPlace>
  );
}

// Run controls (Run, Step, Run to end, Start over …) in a bar under the code. status: e.g. "line 5 of 7"
export function RunBar({ step = 2, status, children }) {
  return (
    <div className="runbar" role="group" aria-label="Run controls">
      {step && <span className="step-num" aria-hidden="true">{step}</span>}
      {children}
      {status && <span className="runbar-status">{status}</span>}
    </div>
  );
}

// fb is null or { kind: "ok" | "bad" | "info", html }. Next to the answer when the activity has one.
export function Feedback({ fb }) {
  const frame = useContext(ActivityFrame);
  const p = <p className={cx("feedback", fb && fb.kind)} aria-live="polite" dangerouslySetInnerHTML={{ __html: fb ? fb.html : "" }} />;
  return <InPlace el={frame && frame.answer ? frame.strip : null}>{p}</InPlace>;
}

export function Serial({ lines, className = "serial" }) {
  const ref = useRef(null);
  useLayoutEffect(() => { if (ref.current) ref.current.scrollTop = ref.current.scrollHeight; }, [lines]);
  return (
    <pre className={className} ref={ref}>
      {lines.map((l, i) => (l.err || l.note ? <span key={i}><span className={l.err ? "err" : "note"}>{l.text}</span>{"\n"}</span> : <span key={i}>{l.text + "\n"}</span>))}
    </pre>
  );
}

// changed: the name of the variable that just changed; tick restarts its highlight
export function Vars({ vars, changed, tick }) {
  const names = Object.keys(vars);
  if (!names.length) return <div className="vars"><span className="empty">No variables yet</span></div>;
  return (
    <div className="vars">
      {names.map(n => (
        <div key={n === changed ? `${n}-${tick}` : n} className={cx("var", n === changed && "changed")}><b>{n}</b><span>{String(vars[n])}</span></div>
      ))}
    </div>
  );
}

/* Numbered, highlighted code.
   cur: line being run · conds: { line: true/false } tags · tags: { line: [{ cls, text }] }
   lineClass: { line: "wrongpick" } · onPick(n): makes non-blank lines clickable · flash: { line, key } or { lines: [..], key }
   prefix(n): an element put before line n's number (an indent button, say)
   Keyboard: the code is one Tab stop; ↑ ↓ move between lines (see useCodeLines), Enter or Space picks. */
export function CodeView({ lines, highlight = hl, cur = 0, conds, tags, lineClass, onPick, flash, prefix }) {
  const lineProps = useCodeLines(lines, highlight === psHl);
  return (
    <ol className="code" aria-label={CODE_HINT + (onPick ? " Press Enter to choose a line." : "")}>
      {lines.map((ln, i) => {
        const n = i + 1, pick = onPick && ln.trim();
        const flashing = flash && (flash.line === n || (flash.lines && flash.lines.includes(n)));
        return (
          <li
            key={flashing ? `${i}-f${flash.key}` : i}
            className={cx(cur === n && "cur", flashing && "flash", lineClass && lineClass[n])}
            {...lineProps(i, pick ? { onKeyDown: e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onPick(n); } } } : {})}
            {...(pick ? { role: "button", onClick: () => onPick(n) } : {})}
          >
            {prefix && prefix(n)}
            <span className="ln">{n}</span>
            <code dangerouslySetInnerHTML={{ __html: highlight(ln) || " " }} />
            {conds && n in conds && <span className={"tag ctag " + (conds[n] ? "true" : "false")}>{conds[n] ? "True" : "False"}</span>}
            {tags && (tags[n] || []).map((t, j) => <span key={j} className={"tag " + t.cls}>{t.text}</span>)}
          </li>
        );
      })}
    </ol>
  );
}

export function CodeBox({ title = "main.py", note, pickable, children, ...view }) {
  return (
    <div className={cx("codebox", pickable && "pickable")}>
      <div className="codebar"><span>{title}</span>{note != null && <span>{note}</span>}</div>
      <div className="codescroll">{children || <CodeView {...view} />}</div>
    </div>
  );
}

export function Panel({ title, className, children }) {
  return <div className={cx("panel", className)}>{title && <p className="panel-title">{title}</p>}{children}</div>;
}

// On to the next round, in the footer. It's the main button once this round is solved, and a quiet skip before that.
// label defaults to "Next <round> →" from the round control ("Next program →"); ref reaches the button, e.g. to focus it.
export const NextButton = forwardRef(function NextButton({ show, label, onClick }, ref) {
  const frame = useContext(ActivityFrame);
  const round = frame && frame.round;
  const solved = round && round.solved.has(round.cur);
  const text = label || `Next ${round && round.label ? round.label.toLowerCase() : "round"} →`;
  return (
    <InPlace el={frame && frame.foot}>
      <button ref={ref} className={cx("btn", "next-btn", solved && "primary")} type="button" hidden={!show} onClick={onClick}>{text}</button>
    </InPlace>
  );
});

// A row of answer buttons that lock after an answer: marks maps option index → "right" | "wrong".
export function OptionRow({ opts, marks = {}, disabled, onPick, className = "optrow", html }) {
  return (
    <div className={className}>
      {opts.map((o, i) => (
        <button key={i} className={cx("btn", marks[i])} type="button" disabled={typeof disabled === "function" ? disabled(i) : disabled} onClick={() => onPick(i)}
          {...(html ? { dangerouslySetInnerHTML: { __html: html(o) } } : { children: o })} />
      ))}
    </div>
  );
}
