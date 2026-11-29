/* Activities where students build or arrange: FlowBuild, FlowMatch, PseudoMatch, PseudoWrite and Parsons puzzles. */
import "./build.css";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import Board, { playOut } from "../components/Board.jsx";
import Flowchart from "../components/Flowchart.jsx";
import { CodeBlock } from "../components/Tooltip.jsx";
import { Answer, CodeBox, Feedback, NextButton, RoundPills, cx, shuffle, useOnHide, useRounds, useRunner } from "../components/ui.jsx";
import { psHl } from "../lib/highlight.js";
import { fcLayout, fcNorm } from "../lib/flowchart.js";
import { ignoreCancel, tone } from "../lib/microbit.js";

// extra = [hint]: what a wrong answer says when the round has no hint of its own. Each lab words it for its
// own charts (the Practice Lab's are loops, the Selection Lab's are if / elif), so it lives in content.js.
const hintOf = (extra, fallback) => (extra && extra[0]) || fallback;

/* ---------- Build the flowchart: choose what goes in each lettered blank ---------- */
const LETTERS = "ABCDEFG";

export function FlowBuild({ act, data, extra, onDone }) {
  const { r, setR, solved, solve, last } = useRounds(data.length, onDone);
  const rd = data[r];
  const [loadKey, setLoadKey] = useState(0);
  const L = useMemo(() => fcLayout(rd.chart), [rd]);
  const blanks = useMemo(() => Object.fromEntries(rd.blanks.map((b, i) => [b, LETTERS[i]])), [rd]);
  const correct = useMemo(() => rd.blanks.map(b => fcNorm(L.nodes.find(n => n.id === b).text)), [rd, L]);
  // Shuffled once per load, so the list doesn't reorder while choosing
  const pool = useMemo(() => shuffle([...new Set(correct.concat(rd.distractors.map(fcNorm)))]), [correct, loadKey]);
  const [picks, setPicks] = useState({});
  const [marks, setMarks] = useState({});
  const [fb, setFb] = useState(null);
  const hint = hintOf(extra, "Match each blank to a line of the code.");

  function load(k) { setR(k); setLoadKey(x => x + 1); setPicks({}); setMarks({}); setFb(null); }
  function check() {
    let right = 0;
    const m = {};
    rd.blanks.forEach((b, i) => {
      const v = picks[i] || "", ok = v === correct[i];
      m[i] = ok ? "right" : v ? "wrong" : "";
      if (ok) right++;
    });
    setMarks(m);
    if (right === rd.blanks.length) {
      setFb({ kind: "ok", html: "<strong>The flowchart matches the code.</strong> " + rd.why });
      solve(r);
    } else setFb({ kind: "bad", html: `<strong>${right} of ${rd.blanks.length} correct.</strong> ` + hint });
  }
  // The chart colours a blank green or red once checked, like its dropdown
  const states = Object.fromEntries(rd.blanks.map((b, i) => [b, marks[i]]).filter(([, s]) => s));
  // Every blank marked right: the answer is in, so the dropdowns lock and Check goes
  const allRight = rd.blanks.every((_, i) => marks[i] === "right");

  return <>
    <RoundPills label={act.roundLabel} count={data.length} cur={r} solved={solved} onPick={load} />
    <div className="split fc-split2">
      <CodeBox lines={rd.code} />
      <div className="fcbox"><Flowchart layout={L} label="Flowchart with blanks" blanks={blanks} states={states} /></div>
    </div>
    <Answer label="Fill each blank" done={allRight}>
      <div className="fc-picks">
        {rd.blanks.map((b, i) => {
          const sid = `${act.id}-pick-${i}`;
          return (
            <div key={`${loadKey}-${i}`} className={cx("fc-pick", marks[i])}>
              <label htmlFor={sid}><span className="sr-only">Blank </span>{LETTERS[i]}</label>
              <select id={sid} value={picks[i] || ""} disabled={allRight}
                onChange={e => { const v = e.target.value; setPicks(p => ({ ...p, [i]: v })); setMarks(m => ({ ...m, [i]: "" })); }}>
                <option value="">Choose…</option>
                {pool.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
          );
        })}
      </div>
      {!allRight && <button className="btn primary" type="button" onClick={check}>Check</button>}
    </Answer>
    <NextButton show={!last} label={act.nextLabel} onClick={() => load(r + 1)} />
    <Feedback fb={fb} />
  </>;
}

/* ---------- Pick the matching code: shared by FlowMatch (from a chart) and PseudoMatch (from a plan) ---------- */
function CodeOptions({ rd, loadKey, marks, onPick }) {
  const order = useMemo(() => shuffle(rd.options.map((_, i) => i)), [rd, loadKey]);
  const done = Object.values(marks).includes("right");
  return (
    <div className="code-opts">
      {order.map((i, n) => (
        // After the right answer the others lock; wrong answers stay clickable but marked, as in the original
        <button key={`${loadKey}-${i}`} type="button" className={cx("code-opt", marks[i])} disabled={done && marks[i] !== "right"} onClick={() => onPick(i)}>
          <span className="code-opt-tag">Option {"ABC"[n]}</span>
          <CodeBlock code={rd.options[i]} keyboard={false} />
        </button>
      ))}
    </div>
  );
}

function useMatchRounds(data, onDone, fallback) {
  const rounds = useRounds(data.length, onDone);
  const rd = data[rounds.r];
  const [marks, setMarks] = useState({});
  const [fb, setFb] = useState(null);
  const [loadKey, setLoadKey] = useState(0);
  function load(k) { rounds.setR(k); setLoadKey(x => x + 1); setMarks({}); setFb(null); }
  function pick(i) {
    if (i === rd.a) {
      setMarks(m => ({ ...m, [i]: "right" }));
      setFb({ kind: "ok", html: "<strong>Correct.</strong> " + rd.why });
      rounds.solve(rounds.r);
    } else {
      setMarks(m => ({ ...m, [i]: "wrong" }));
      setFb({ kind: "bad", html: "<strong>Not that one.</strong> " + ((rd.hints && rd.hints[i]) || fallback) });
    }
  }
  return { ...rounds, rd, marks, fb, loadKey, load, pick, found: Object.values(marks).includes("right") };
}

export function FlowMatch({ act, data, extra, onDone }) {
  const M = useMatchRounds(data, onDone, hintOf(extra, "Follow every arrow and compare it with the code."));
  const L = useMemo(() => fcLayout(M.rd.chart), [M.rd]);
  return <>
    <RoundPills label={act.roundLabel} count={data.length} cur={M.r} solved={M.solved} onPick={M.load} />
    <div className="split fc-split">
      <div className="fcbox"><Flowchart layout={L} label="Flowchart to match" /></div>
      <CodeOptions rd={M.rd} loadKey={M.loadKey} marks={M.marks} onPick={M.pick} />
    </div>
    {/* The options are whole programs, too big for the strip: they stay beside the chart and the strip asks the question */}
    <Answer label="Which program matches the flowchart?" done={M.found} />
    <NextButton show={!M.last} label={act.nextLabel} onClick={() => M.load(M.r + 1)} />
    <Feedback fb={M.fb} />
  </>;
}

const PS_KEYS = ["SET … TO", "INPUT", "DISPLAY", "IF … THEN", "ELSE IF", "ELSE", "END IF", "REPEAT FOREVER", "STOP REPEATING", "WAIT"];
function PsLegend() {
  return <div className="ps-legend"><span className="panel-title">Pseudocode keywords</span>{PS_KEYS.map(k => <code key={k}>{k}</code>)}</div>;
}

export function PseudoMatch({ act, data, onDone }) {
  const M = useMatchRounds(data, onDone, "Compare each pseudocode line with the Python, one line at a time.");
  return <>
    <PsLegend />
    <RoundPills label={act.roundLabel} count={data.length} cur={M.r} solved={M.solved} onPick={M.load} />
    <div className="split fc-split">
      <CodeBox title="pseudocode" lines={M.rd.ps} highlight={psHl} />
      <CodeOptions rd={M.rd} loadKey={M.loadKey} marks={M.marks} onPick={M.pick} />
    </div>
    <Answer label="Which Python matches the pseudocode?" done={M.found} />
    <NextButton show={!M.last} label={act.nextLabel} onClick={() => M.load(M.r + 1)} />
    <Feedback fb={M.fb} />
  </>;
}

/* ---------- Order the lines: shared by PseudoWrite (a plan) and Parsons (a program) ---------- */
// Lines move between the bank and the target by click (or Enter / Space, as they're buttons).
// rd.sol is the answer in order; rd.traps maps each wrong line to why it's wrong.
function useLineOrder(rd) {
  const dealt = x => ({ bank: shuffle(x.sol.concat(Object.keys(x.traps))), target: [] });
  const [lists, setLists] = useState(() => dealt(rd));
  const [bad, setBad] = useState(-1);
  // A new or restarted round: deal its lines out again
  function deal(x) { setLists(dealt(x)); setBad(-1); }
  // The clicked button disappears, so keep focus in the list it came from rather than losing it to the page
  const refs = { bank: useRef(null), target: useRef(null) };
  const focusNext = useRef(null);
  useLayoutEffect(() => {
    const f = focusNext.current;
    focusNext.current = null;
    if (!f || !refs[f.from].current) return;
    const btns = refs[f.from].current.querySelectorAll("button.pline");
    const to = btns[Math.min(f.idx, btns.length - 1)] || refs[f.from === "bank" ? "target" : "bank"].current.querySelector("button.pline");
    if (to) to.focus();
  });
  function move(from, k) {
    const to = from === "bank" ? "target" : "bank";
    focusNext.current = { from, idx: k };
    setLists(l => ({ [from]: l[from].filter((_, j) => j !== k), [to]: l[to].concat(l[from][k]) }));
    setBad(-1);
  }
  // Same checks, in the same order, as the original pages. Returns { ok } or { msg, line } for a wrong line (0-based in the target).
  function check() {
    const t = lists.target;
    const trap = t.findIndex(x => rd.traps[x]);
    if (trap > -1) { setBad(trap); return { kind: "trap", html: "<strong>One of these is a trap.</strong> " + rd.traps[t[trap]] }; }
    setBad(-1);
    if (t.length < rd.sol.length) return { kind: "short", html: `You have ${t.length} of ${rd.sol.length} lines. Keep going.` };
    const wrong = t.findIndex((x, k) => x !== rd.sol[k]);
    if (wrong > -1) { setBad(wrong); return { kind: "order", wrong }; }
    return { kind: "ok" };
  }
  return { ...lists, bad, refs, move, check, deal };
}

// Indentation matters (traps often differ only by indent), so screen readers hear it too
function lineLabel(text) {
  const n = Math.floor(text.match(/^ */)[0].length / 4);
  return text.trim() + (n ? `, indented ${n} level${n > 1 ? "s" : ""}` : "");
}

// locked: the answer is in, so the lines stay where they are (Start again deals them out afresh)
function LineLists({ O, bankTitle, targetTitle, emptyTarget, fixed = [], highlight, locked }) {
  const btn = (from, t, k) => (
    <button key={`${from}-${k}-${t}`} type="button" className={cx("pline", from === "target" && k === O.bad && "wrongline")} disabled={locked}
      aria-label={(from === "bank" ? "Add: " : "Remove: ") + lineLabel(t)} onClick={() => O.move(from, k)}
      {...(highlight ? { dangerouslySetInnerHTML: { __html: highlight(t) } } : { children: t })} />
  );
  return (
    <div className="parsons">
      <div>
        <p className="panel-title">{bankTitle}</p>
        <div className="plist" ref={O.refs.bank}>
          {O.bank.length ? O.bank.map((t, k) => btn("bank", t, k)) : <span className="empty">All lines used</span>}
        </div>
      </div>
      <div>
        <p className="panel-title">{targetTitle}</p>
        <div className="plist target" ref={O.refs.target}>
          {fixed.map((t, k) => <div key={"f" + k} className="pline fixed">{t}</div>)}
          {!O.target.length && emptyTarget && <span className="empty">{emptyTarget}</span>}
          {O.target.map((t, k) => btn("target", t, k))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Write the pseudocode: order the plan lines to match the Python ---------- */
export function PseudoWrite({ act, data, onDone }) {
  const { r, setR, solved, solve, last } = useRounds(data.length, onDone);
  const rd = data[r];
  const O = useLineOrder(rd);
  const [fb, setFb] = useState(null);
  const done = !!fb && fb.kind === "ok";

  function load(k) { setR(k); O.deal(data[k]); setFb(null); }
  function check() {
    const res = O.check();
    if (res.kind === "ok") {
      setFb({ kind: "ok", html: "<strong>That plan matches the code.</strong> " + rd.why });
      solve(r);
    } else if (res.kind === "order") setFb({ kind: "bad", html: `<strong>Line ${res.wrong + 1} is out of place.</strong> Follow the Python from top to bottom: each pseudocode line describes one Python line, in the same order.` });
    else setFb({ kind: "bad", html: res.html });
  }

  return <>
    <RoundPills label={act.roundLabel} count={data.length} cur={r} solved={solved} onPick={load} />
    {/* The line lists are the answer, so they stay in the body; the strip holds the task and Check */}
    <Answer done={done}>
      <span className="answer-q answer-task" dangerouslySetInnerHTML={{ __html: rd.task + " Click a line to add it; click it again to send it back." }} />
      {!done && <button className="btn primary" type="button" onClick={check}>Check</button>}
      <button className="btn" type="button" onClick={() => load(r)}>Start again</button>
    </Answer>
    <div className="split pw-split">
      <CodeBox lines={rd.py} />
      <LineLists O={O} bankTitle="Pseudocode lines (two are traps)" targetTitle="Your plan" emptyTarget="Click lines on the left to build the plan" highlight={psHl} locked={done} />
    </div>
    <NextButton show={!last} label={act.nextLabel} onClick={() => load(r + 1)} />
    <Feedback fb={fb} />
  </>;
}

/* ---------- Parsons puzzle: order the Python lines, then watch it run ---------- */
// extra = [fixedLines, orderHint]: lines already in place at the top (e.g. imports), and the hint for a line out of order.
export function Parsons({ act, data, extra = [], onDone, visible }) {
  const [fixedLines = [], orderHint = ""] = extra;
  const R = useRunner();
  const board = useRef(null);
  const { r, setR, solved, solve, last } = useRounds(data.length, onDone);
  const rd = data[r];
  const fixed = rd.fixed || fixedLines;
  const O = useLineOrder(rd);
  const [fb, setFb] = useState(null);
  // The file lab's puzzles said "Check", the others "Check & run"
  const label = fixedLines.some(l => /\bos\b/.test(l)) ? "Check" : "Check & run";
  const done = !!fb && fb.kind === "ok";

  function load(k) { R.stop(); if (board.current) board.current.clear(); setR(k); O.deal(data[k]); setFb(null); }
  useOnHide(visible, () => { R.stop(); if (board.current) board.current.clear(); });

  async function check() {
    const res = O.check();
    if (res.kind === "order") { setFb({ kind: "bad", html: `<strong>Line ${res.wrong + fixed.length + 1} is out of place.</strong> ${orderHint}` }); return; }
    if (res.kind !== "ok") { setFb({ kind: "bad", html: res.html }); return; }
    const count = solved.has(r) ? solved.size : solved.size + 1;
    solve(r);
    setFb({ kind: "ok", html: "<strong>That runs.</strong> " + (rd.done || "") + (count < data.length ? " Try another puzzle." : " All puzzles solved.") });
    const s = R.start();
    try { await playOut(board.current, rd.out, s, tone); } catch (e) { ignoreCancel(e); }
  }

  return <>
    <RoundPills label={act.roundLabel} count={data.length} cur={r} solved={solved} onPick={load} />
    {/* The line lists are the answer, so they stay in the body; the strip holds the task and Check */}
    <Answer done={done}>
      <span className="answer-q answer-task" dangerouslySetInnerHTML={{ __html: rd.task + " Click a line to add it. Click it again to send it back." }} />
      {!done && <button className="btn primary" type="button" onClick={check}>{label}</button>}
      <button className="btn" type="button" onClick={() => load(r)}>Start again</button>
    </Answer>
    <div className="parsons-run">
      <LineLists O={O} bankTitle="Lines to use (two are traps)" targetTitle="Your program" fixed={fixed} locked={done} />
      <Board ref={board} />
    </div>
    {/* Parsons rounds had no Next button; the footer has one now like every other activity */}
    <NextButton show={!last} label={act.nextLabel} onClick={() => load(r + 1)} />
    <Feedback fb={fb} />
  </>;
}
