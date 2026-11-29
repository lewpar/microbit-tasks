/* The Practice Lab's one-off activities, by activity id. Each one is a hand-built simulation
   (scripted, not run through python.js) ported from the original page. */
import { useEffect, useRef, useState } from "react";
import Board, { playOut } from "../../components/Board.jsx";
import { Answer, CodeBox, Feedback, NextButton, Panel, RoundPills, RunBar, Serial, Vars, cx, shuffle, useOnHide, useRounds, useRunner, useSerial } from "../../components/ui.jsx";
import { Quiz } from "../../activities/index.js";
import { esc } from "../../lib/highlight.js";
import { ignoreCancel } from "../../lib/microbit.js";
import { E1, E2, F1, F3_DEFS, F3_GOAL, F3_MAKERS, F4, V1, V3, rnd } from "./custom-data.js";
import "./custom.css";

// Typed answers: ignore case, outer quotes and extra spaces; numbers compare by value
const norm = s => String(s).trim().replace(/^["']|["']$/g, "").trim().toLowerCase().replace(/\s+/g, " ");
function same(typed, answer) {
  const a = norm(typed), b = norm(answer);
  if (a === b) return true;
  return /^-?\d+(\.\d+)?$/.test(a) && /^-?\d+(\.\d+)?$/.test(b) && Number(a) === Number(b);
}
const NO_VARS = { vars: {}, changed: null, tick: 0 };
// The scroll speed the original page used
const SCROLL = 110;

/* ---------- v1: predict, then trace ---------- */
function V1Act({ act, onDone, visible }) {
  const R = useRunner();
  const board = useRef(null);
  const { r, setR, solved, solve, last } = useRounds(V1.length, onDone);
  const [guess, setGuess] = useState("");
  const [locked, setLocked] = useState(false);
  const [i, setI] = useState(0); // next step to run
  const [runAll, setRunAll] = useState(false);
  const [cur, setCur] = useState(0);
  const [vars, setVars] = useState(NO_VARS);
  const [fb, setFb] = useState(null);
  const [finished, setFinished] = useState(false);
  const step = useRef(0), busy = useRef(false), input = useRef(null);
  const p = V1[r];

  function load(k) {
    R.stop(); busy.current = false; step.current = 0;
    setR(k); setI(0); setRunAll(false); setCur(0); setVars(NO_VARS);
    board.current.clear();
    setGuess(""); setLocked(false); setFb(null); setFinished(false);
  }
  useOnHide(visible, () => { if (busy.current) load(r); });

  function lock() {
    if (!guess.trim()) { setFb({ kind: "bad", html: "Type what you think will scroll first." }); input.current.focus(); return; }
    setLocked(true);
    setFb({ kind: "info", html: "Prediction locked. Step through the program." });
  }
  async function doStep(s) {
    const st = p.steps[step.current++];
    setI(step.current); setCur(st.l);
    if (st.set) setVars(v => ({ vars: { ...v.vars, ...st.set }, changed: Object.keys(st.set)[0], tick: v.tick + 1 }));
    if (st.scroll !== undefined) {
      await board.current.scroll(st.scroll, s, SCROLL);
      const right = same(guess, p.answer);
      solve(r); setFinished(true);
      setFb({ kind: right ? "ok" : "bad", html: (right ? "<strong>Correct.</strong> " : `<strong>Not quite.</strong> It scrolled <code>${esc(st.scroll)}</code>. `) + p.why });
    }
  }
  function stepOnce() {
    if (busy.current) return;
    busy.current = true;
    doStep(R.start()).catch(ignoreCancel).finally(() => { busy.current = false; });
  }
  async function runToEnd() {
    if (busy.current) return;
    busy.current = true; setRunAll(true);
    const s = R.start();
    try {
      while (step.current < p.steps.length) { await doStep(s); if (step.current < p.steps.length) await s.sleep(550); }
    } catch (e) { ignoreCancel(e); } finally { busy.current = false; }
  }

  const stepping = locked && !runAll && i < p.steps.length;
  const gid = act.id + "-guess";
  return <>
    <RoundPills label={act.roundLabel} count={V1.length} cur={r} solved={solved} onPick={load} />
    <Answer done={locked}>
      <label htmlFor={gid} className="answer-q">It will scroll</label>
      <input type="text" id={gid} ref={input} autoComplete="off" placeholder="your answer" value={guess} disabled={locked}
        onChange={e => setGuess(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !locked) lock(); }} />
      {!locked && <button className="btn primary" type="button" onClick={lock}>Lock in</button>}
    </Answer>
    <div className="split">
      <div className="side">
        <CodeBox lines={p.lines} cur={cur} />
        {/* Stepping opens once the prediction is locked in */}
        {locked && (
          <RunBar status={finished ? "finished" : cur ? `line ${cur} of ${p.lines.length}` : null}>
            <button className="btn primary" type="button" disabled={!stepping} onClick={stepOnce}>Step ▸</button>
            <button className="btn" type="button" disabled={!stepping} onClick={runToEnd}>Run to end</button>
          </RunBar>
        )}
      </div>
      <div className="side">
        <Board ref={board} />
        <Panel title="Variables"><Vars {...vars} /></Panel>
      </div>
    </div>
    <NextButton show={!last} label={act.nextLabel} onClick={() => load(r + 1)} />
    <Feedback fb={fb} />
  </>;
}

/* ---------- v2: arrow animation ---------- */
const ARROW_NAMES = { W: "left_image", N: "up_image", E: "right_image", S: "down_image" };
const ARROW_BTNS = [["W", "← left", "left"], ["N", "↑ up", "up"], ["E", "→ right", "right"], ["S", "↓ down", "down"]];

// The program the arrow sequence writes: one variable per arrow used, wait_time, then show + sleep for each arrow
function buildArrows(seq, wait) {
  const lines = ["from microbit import *", ""];
  ["W", "N", "E", "S"].filter(d => seq.includes(d)).forEach(d => lines.push(`${ARROW_NAMES[d]} = Image.ARROW_${d}`));
  lines.push(`wait_time = ${wait}`);
  const waitLn = lines.length;
  lines.push("");
  const steps = [];
  seq.forEach(d => {
    lines.push(`display.show(${ARROW_NAMES[d]})`); const show = lines.length;
    lines.push("sleep(wait_time)"); steps.push({ d, show, sleep: lines.length });
  });
  return { lines, steps, waitLn };
}

function V2Act({ onDone, visible }) {
  const R = useRunner();
  const board = useRef(null);
  const [seq, setSeq] = useState(["W", "E", "W", "E"]);
  const [wait, setWait] = useState(2000);
  const [played, setPlayed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [cur, setCur] = useState(0);
  const [flash, setFlash] = useState(null);
  const [fb, setFb] = useState(null);
  const gen = buildArrows(seq, wait);
  const goals = {
    updown: seq.includes("N") && seq.includes("S"),
    clock: seq.length === 4 && ["NESW", "ESWN", "SWNE", "WNES"].includes(seq.join("")),
    fast: wait < 1000,
    played
  };

  useEffect(() => { board.current.show("ARROW_W"); }, []);
  function stop() { if (playing) board.current.clear(); R.stop(); setPlaying(false); setCur(0); }
  useOnHide(visible, () => { if (playing) stop(); });

  function change(next) { stop(); setPlayed(false); setSeq(next); setFb(null); }
  function add(d) {
    if (seq.length >= 8) { setFb({ kind: "bad", html: "That's 8 arrows. Remove one before adding more." }); return; }
    change([...seq, d]);
  }
  function slide(v) {
    stop(); setWait(v); setPlayed(false);
    // Light up every line that uses wait_time, to show one change reaches them all
    const g = buildArrows(seq, v);
    setFlash(f => ({ lines: [g.waitLn, ...g.steps.map(st => st.sleep)], key: (f ? f.key : 0) + 1 }));
  }
  async function play() {
    if (playing) { stop(); board.current.clear(); return; }
    if (!seq.length) { setFb({ kind: "bad", html: "Add at least one arrow first." }); return; }
    const s = R.start(); setPlaying(true);
    try {
      for (const st of gen.steps) {
        setCur(st.show); board.current.show("ARROW_" + st.d); await s.sleep(250);
        setCur(st.sleep); await s.sleep(Math.max(0, wait - 250));
      }
      setCur(0); setPlaying(false); setPlayed(true);
      if (goals.updown && goals.clock && goals.fast) {
        setFb({ kind: "ok", html: `<strong>Done.</strong> The arrow spins clockwise. You set <code>wait_time</code> on one line and it changed all ${seq.length} pauses.` });
        onDone();
      } else {
        const miss = !goals.updown ? "Add the up and down arrows." : !goals.clock ? "Put exactly four arrows in clockwise order: up, right, down, left." : "Drag wait_time below 1000 ms.";
        setFb({ kind: "info", html: miss });
      }
    } catch (e) { ignoreCancel(e); }
  }

  return <>
    <div className="split">
      <div className="side">
        <CodeBox lines={gen.lines} cur={cur} flash={flash} note={seq.length ? `wait_time used ${seq.length}×` : ""} />
        {/* A sandbox with no question, so the run bar has no step number */}
        <RunBar step={null} status={playing ? "playing…" : played ? "finished" : null}>
          <button className="btn primary" type="button" onClick={play}>{playing ? "■ Stop" : "▶ Play"}</button>
        </RunBar>
      </div>
      <div className="side">
        <Board ref={board} />
        <Panel title="Goal: spin the arrow clockwise">
          <ul className="goals">
            <li className={cx(goals.updown && "met")}>Use the up and down arrows</li>
            <li className={cx(goals.clock && "met")}>Four arrows in clockwise order (up, right, down, left)</li>
            <li className={cx(goals.fast && "met")}><code>wait_time</code> under 1 second</li>
            <li className={cx(goals.played && "met")}>Play it</li>
          </ul>
        </Panel>
      </div>
    </div>
    <div className="controls">
      <div className="arrows" role="group" aria-label="Add an arrow">
        {ARROW_BTNS.map(([d, label, name]) => <button key={d} className="btn" type="button" aria-label={`Add ${name} arrow`} onClick={() => add(d)}>{label}</button>)}
      </div>
      <button className="btn" type="button" onClick={() => change(seq.slice(0, -1))}>Remove last</button>
      <button className="btn" type="button" onClick={() => change([])}>Clear</button>
    </div>
    <div className="controls">
      <label htmlFor="v2-wait">wait_time</label>
      <input type="range" id="v2-wait" min="200" max="2000" step="100" value={wait} onChange={e => slide(+e.target.value)} />
      <span className="mono">{wait} ms</span>
    </div>
    <Feedback fb={fb} />
  </>;
}

/* ---------- v3: naming quiz (the shared Quiz kind) ---------- */
function V3Act({ onDone }) { return <Quiz data={V3} onDone={onDone} />; }

/* ---------- f1: follow the calls ---------- */
function F1Act({ act, onDone, visible }) {
  const R = useRunner();
  const board = useRef(null);
  const { r, setR, solved, solve, last } = useRounds(F1.length, onDone);
  const [guess, setGuess] = useState("");
  const [locked, setLocked] = useState(false);
  const [running, setRunning] = useState(false);
  const [cur, setCur] = useState(0);
  const [hearts, setHearts] = useState(0);
  const [stack, setStack] = useState(["main program"]);
  const [speed, setSpeed] = useState("1");
  const [fb, setFb] = useState(null);
  const input = useRef(null), busy = useRef(false);
  const p = F1[r];

  function load(k) {
    R.stop(); busy.current = false; setRunning(false); setR(k);
    setCur(0); setHearts(0); setStack(["main program"]); board.current.clear();
    setGuess(""); setLocked(false); setFb(null);
  }
  useOnHide(visible, () => { if (busy.current) load(r); });

  function lock() {
    if (guess === "") { setFb({ kind: "bad", html: "Enter a number first." }); input.current.focus(); return; }
    setLocked(true);
    setFb({ kind: "info", html: "Locked in. Press Run and follow the arrow." });
  }
  async function run() {
    if (busy.current) return;
    const s = R.start(), k = +speed;
    busy.current = true; setRunning(true);
    let n = 0;
    const calls = ["main program"];
    setHearts(0); setStack(calls.slice()); setFb(null);
    // Walk the scripted ops; a call pushes onto the stack, jumps to the def line, runs the body, then pops
    async function exec(ops, ctx) {
      for (const [ln, op, arg, param] of ops) {
        setCur(ln);
        if (op === "call") {
          await s.sleep(260 * k);
          calls.push(param ? `${arg}(Image.${param})` : `${arg}()`); setStack(calls.slice());
          setCur(p.F[arg].def); await s.sleep(220 * k);
          await exec(p.F[arg].body, { icon: param });
          calls.pop(); setStack(calls.slice());
        } else if (op === "show") {
          const img = arg === "$icon" ? ctx.icon : arg;
          board.current.show(img);
          if (img === "HEART") setHearts(++n);
          await s.sleep(120 * k);
        } else if (op === "clear") { board.current.clear(); await s.sleep(80 * k); }
        else if (op === "sleep") await s.sleep(arg * k);
      }
    }
    try {
      await exec(p.main, {});
      setCur(0);
      const right = +guess === p.answer;
      setFb({ kind: right ? "ok" : "bad", html: (right ? `<strong>Correct, ${p.answer} hearts.</strong> ` : `<strong>It was ${p.answer}.</strong> You said ${esc(guess)}. `) + p.why });
      solve(r);
    } catch (e) { ignoreCancel(e); return; }
    busy.current = false; setRunning(false);
  }

  return <>
    <RoundPills label={act.roundLabel} count={F1.length} cur={r} solved={solved} onPick={load} />
    <Answer done={locked}>
      <label htmlFor="f1-guess" className="answer-q">Hearts</label>
      <input type="number" id="f1-guess" ref={input} min="0" max="20" placeholder="?" value={guess} disabled={locked}
        onChange={e => setGuess(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !locked) lock(); }} />
      {!locked && <button className="btn primary" type="button" onClick={lock}>Lock in</button>}
    </Answer>
    <div className="split">
      <div className="side">
        <CodeBox lines={p.lines} cur={cur} />
        {/* Running opens once the guess is locked in */}
        {locked && (
          <RunBar status={running ? "running…" : solved.has(r) ? "finished" : null}>
            <button className="btn primary" type="button" disabled={running} onClick={run}>▶ Run</button>
            <label htmlFor="f1-speed">Speed</label>
            <select id="f1-speed" value={speed} onChange={e => setSpeed(e.target.value)}><option value="1">Normal</option><option value="2.2">Slow</option></select>
          </RunBar>
        )}
      </div>
      <div className="side">
        <Board ref={board} />
        <Panel title="Call stack: who called whom">
          <div className="stack">{stack.flatMap((name, j) => (j ? [<i key={"i" + j}>→</i>] : []).concat(<span key={j}>{name}</span>))}</div>
        </Panel>
        <Panel className="stat"><span>Hearts shown</span><strong>{hearts}</strong></Panel>
      </div>
    </div>
    <NextButton show={!last} label={act.nextLabel} onClick={() => load(r + 1)} />
    <Feedback fb={fb} />
  </>;
}

/* ---------- f2: parameter playground ---------- */
const F2_HEAD = ["from microbit import *", "", "def flash_icon(icon, delay):", "    display.show(icon)", "    sleep(delay)", "    display.clear()", "    sleep(delay)", ""];
const F2_ICONS = ["HEART", "SQUARE", "HAPPY", "DIAMOND", "YES"];

function F2Act({ onDone, visible }) {
  const R = useRunner();
  const board = useRef(null);
  const [calls, setCalls] = useState([{ icon: "HEART", delay: 500 }]);
  const [icon, setIcon] = useState("HEART");
  const [delay, setDelay] = useState("500");
  const [played, setPlayed] = useState(false);
  const [running, setRunning] = useState(false);
  const [cur, setCur] = useState(0);
  const [vars, setVars] = useState(NO_VARS);
  const [fb, setFb] = useState(null);
  const order = calls.map(c => c.icon + c.delay).join(",") === "HEART1000,SQUARE200,HEART1000";

  useEffect(() => { board.current.show("HEART"); }, []);
  function stop() { if (running) board.current.clear(); R.stop(); setRunning(false); setCur(0); setVars(NO_VARS); }
  useOnHide(visible, () => { if (running) stop(); });

  function addCall() {
    if (calls.length >= 6) { setFb({ kind: "bad", html: "Six calls is the limit here. Remove one first." }); return; }
    stop(); setPlayed(false);
    setCalls([...calls, { icon, delay: +delay }]); setFb(null);
  }
  function remove(k) { stop(); setCalls(calls.filter((_, j) => j !== k)); setPlayed(false); }
  async function run() {
    if (running) { stop(); board.current.clear(); return; }
    if (!calls.length) { setFb({ kind: "bad", html: "Add a call first." }); return; }
    const s = R.start(); setRunning(true); setFb(null);
    let tick = 0;
    try {
      for (let k = 0; k < calls.length; k++) {
        const c = calls[k];
        setCur(F2_HEAD.length + k + 1); setVars(NO_VARS); await s.sleep(350);
        setCur(3); setVars({ vars: { icon: "Image." + c.icon, delay: c.delay }, changed: "icon", tick: ++tick }); await s.sleep(450);
        setCur(4); board.current.show(c.icon); await s.sleep(150);
        setCur(5); await s.sleep(c.delay);
        setCur(6); board.current.clear(); await s.sleep(150);
        setCur(7); await s.sleep(c.delay);
      }
      R.stop(); setRunning(false); setCur(0); setVars(NO_VARS);
      setPlayed(true);
      if (order) { setFb({ kind: "ok", html: "<strong>Done.</strong> The same four lines ran every time. Only the values passed in changed." }); onDone(); }
      else setFb({ kind: "info", html: "That ran fine. Now match the goal: remove calls with × and add them in the right order." });
    } catch (e) { ignoreCancel(e); }
  }

  return <>
    <div className="split">
      <div className="side">
        <CodeBox lines={F2_HEAD.concat(calls.map(c => `flash_icon(Image.${c.icon}, ${c.delay})`))} cur={cur} />
        {/* A sandbox with no question, so the run bar has no step number */}
        <RunBar step={null} status={running ? "running…" : played ? "finished" : null}>
          <button className="btn primary" type="button" onClick={run}>{running ? "■ Stop" : "▶ Run"}</button>
        </RunBar>
      </div>
      <div className="side">
        <Board ref={board} />
        <Panel title="Inside flash_icon right now"><Vars {...vars} /></Panel>
        <Panel title="Goal">
          <ul className="goals">
            <li className={cx(order && "met")}>HEART slow (1000), then SQUARE fast (200), then HEART slow (1000)</li>
            <li className={cx(played && "met")}>Run it</li>
          </ul>
        </Panel>
      </div>
    </div>
    <div className="controls">
      <label htmlFor="f2-icon">icon</label>
      <select id="f2-icon" value={icon} onChange={e => setIcon(e.target.value)}>{F2_ICONS.map(o => <option key={o}>{o}</option>)}</select>
      <label htmlFor="f2-delay">delay</label>
      <select id="f2-delay" value={delay} onChange={e => setDelay(e.target.value)}>{["200", "500", "1000"].map(o => <option key={o}>{o}</option>)}</select>
      <button className="btn" type="button" onClick={addCall}>Add call</button>
    </div>
    <div className="calls">
      {calls.map((c, k) => (
        <div className="call" key={k}>
          <span>{k + 1}. flash_icon(Image.{c.icon}, {c.delay})</span>
          <button type="button" aria-label={`Remove call ${k + 1}`} onClick={() => remove(k)}>×</button>
        </div>
      ))}
    </div>
    <Feedback fb={fb} />
  </>;
}

/* ---------- f3: what comes back? ---------- */
// A random call, never the same kind twice in a row
function nextCall(lastKind) {
  let k; do { k = rnd(0, F3_MAKERS.length - 1); } while (k === lastKind);
  return { kind: k, ...F3_MAKERS[k]() };
}

function F3Act({ act, onDone }) {
  const R = useRunner();
  const board = useRef(null);
  const [q, setQ] = useState(() => nextCall(-1));
  const [guess, setGuess] = useState("");
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [cur, setCur] = useState(0);
  const [fb, setFb] = useState(null);
  const input = useRef(null), nextBtn = useRef(null);
  const lines = F3_DEFS.concat([`result = ${q.call}`, "display.scroll(result)"]);
  const shown = q.show || q.ans;

  useEffect(() => { if (score >= F3_GOAL) onDone(); }, [score, onDone]);
  // Focus moves to Next after an answer (Enter in the box is stopped above, so it can't also press Next)
  useEffect(() => { if (answered && nextBtn.current) nextBtn.current.focus(); }, [answered]);

  function next() {
    R.stop(); setQ(nextCall(q.kind));
    setGuess(""); setAnswered(false); setFb(null); setCur(0); board.current.clear();
    setTimeout(() => input.current && input.current.focus());
  }
  async function check() {
    if (answered) return;
    if (!guess.trim()) { setFb({ kind: "bad", html: "Type the value you think comes back." }); input.current.focus(); return; }
    setAnswered(true);
    const right = same(guess, q.ans);
    if (right) setScore(n => n + 1);
    setFb({ kind: right ? "ok" : "bad", html: (right ? "<strong>Correct.</strong> " : `<strong>It returns <code>${esc(shown)}</code>.</strong> `) + esc(q.why) + "." });
    // Show the call running: the result line, the return line inside the function, then the scroll
    const s = R.start();
    try {
      setCur(F3_DEFS.length + 1); await s.sleep(350);
      setCur(q.ret); await s.sleep(500);
      setCur(F3_DEFS.length + 2); await board.current.scroll(shown, s, SCROLL);
      setCur(0);
    } catch (e) { ignoreCancel(e); }
  }

  return <>
    <Answer done={answered}>
      <label htmlFor="f3-guess" className="answer-q">result =</label>
      <input type="text" id="f3-guess" ref={input} autoComplete="off" placeholder="value" value={guess} disabled={answered}
        onChange={e => setGuess(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !answered) { e.preventDefault(); check(); } }} />
      {!answered && <button className="btn primary" type="button" onClick={check}>Check</button>}
    </Answer>
    <div className="split">
      <CodeBox lines={lines} cur={cur} note={`${Math.min(score, F3_GOAL)}/${F3_GOAL} correct`} />
      <div className="side">
        <Board ref={board} />
        <Panel title="The call">
          <div className="machine"><span className="box">{q.call}</span><span className="arrow">returns →</span><span className="box out">{answered ? shown : "?"}</span></div>
        </Panel>
      </div>
    </div>
    {/* Calls never run out, so Next only appears once this one is answered (no skipping to an easier one) */}
    <NextButton ref={nextBtn} show={answered} label={act.nextLabel} onClick={next} />
    <Feedback fb={fb} />
  </>;
}

/* ---------- f4: assemble the function (Parsons puzzle) ---------- */
function F4Act({ act, onDone }) {
  const R = useRunner();
  const board = useRef(null);
  const { r, setR, solved, solve, last } = useRounds(F4.length, onDone);
  const deal = k => shuffle(F4[k].sol.concat(Object.keys(F4[k].traps)));
  const [bank, setBank] = useState(() => deal(0));
  const [target, setTarget] = useState([]);
  const [bad, setBad] = useState(-1);
  const [fb, setFb] = useState(null);
  const pz = F4[r];

  function load(k) { R.stop(); setR(k); board.current.clear(); setBank(deal(k)); setTarget([]); setBad(-1); setFb(null); }
  function toTarget(k) { setTarget([...target, bank[k]]); setBank(bank.filter((_, j) => j !== k)); setBad(-1); }
  function toBank(k) { setBank([...bank, target[k]]); setTarget(target.filter((_, j) => j !== k)); setBad(-1); }

  async function check() {
    const trap = target.findIndex(t => pz.traps[t]);
    if (trap > -1) { setBad(trap); setFb({ kind: "bad", html: "<strong>One of these is a trap.</strong> " + pz.traps[target[trap]] }); return; }
    if (target.length < pz.sol.length) { setBad(-1); setFb({ kind: "bad", html: `You have ${target.length} of ${pz.sol.length} lines. Keep going.` }); return; }
    const wrong = target.findIndex((t, k) => t !== pz.sol[k]);
    if (wrong > -1) {
      setBad(wrong);
      const defEnd = pz.sol.findIndex((t, k) => k > 0 && !t.startsWith(" "));
      const hint = wrong < defEnd ? "A function has to be defined (the <code>def</code> line, then its indented body) before you can call it." : "Check the order the program should do things in.";
      setFb({ kind: "bad", html: `<strong>Line ${wrong + 2} is out of place.</strong> ${hint}` });
      return;
    }
    setBad(-1);
    const left = solved.has(r) ? F4.length - solved.size : F4.length - solved.size - 1;
    solve(r);
    setFb({ kind: "ok", html: "<strong>That runs.</strong> " + (left > 0 ? "Try another puzzle." : "All puzzles solved.") });
    const s = R.start();
    try { await playOut(board.current, pz.out, s, () => {}); } catch (e) { ignoreCancel(e); }
  }

  return <>
    <p className="brief" dangerouslySetInnerHTML={{ __html: pz.task + " Click a line to add it. Click it again to send it back." }} />
    <RoundPills label={act.roundLabel} count={F4.length} cur={r} solved={solved} onPick={load} />
    <div className="parsons">
      <div>
        <p className="panel-title">Lines to use (two are traps)</p>
        <div className="plist">
          {!bank.length && <span className="empty">All lines used</span>}
          {bank.map((t, k) => <button key={k} type="button" className="pline" onClick={() => toTarget(k)}>{t}</button>)}
        </div>
      </div>
      <div className="side">
        <p className="panel-title">Your program</p>
        <div className="plist target">
          <div className="pline fixed">from microbit import *</div>
          {target.map((t, k) => <button key={k} type="button" className={cx("pline", k === bad && "wrongline")} onClick={() => toBank(k)}>{t}</button>)}
        </div>
        {/* The answer is the program itself, so there's no question strip: checking runs it, from under the program */}
        <RunBar step={null}>
          <button className="btn primary" type="button" onClick={check}>Check &amp; run</button>
          <button className="btn" type="button" onClick={() => load(r)}>Start again</button>
        </RunBar>
        <Feedback fb={fb} />
        <Board ref={board} />
      </div>
    </div>
    <NextButton show={!last} label={act.nextLabel} onClick={() => load(r + 1)} />
  </>;
}

/* ---------- e1: inside or outside? ---------- */
const E1_OFF = 3; // program lines start at line 3, after the import and a blank line
const BREAK = Symbol("break");

// Python's indentation rules, simplified to what these programs can contain
function indentError(ls, ind) {
  for (let k = 0; k < ls.length; k++) {
    const prevOpens = k > 0 && ls[k - 1].t.endsWith(":");
    const prev = k > 0 ? ind[k - 1] : 0;
    if (prevOpens && ind[k] !== prev + 1) return { k, msg: `IndentationError: expected an indented block after '${ls[k - 1].t.split(" ")[0]}' statement on line ${E1_OFF + k - 1}` };
    if (!prevOpens && ind[k] > prev) return { k, msg: "IndentationError: unexpected indent" };
  }
  if (ls[ls.length - 1].t.endsWith(":")) return { k: ls.length - 1, msg: "IndentationError: expected an indented block" };
  return null;
}
// Nest the lines by indent: a line ending in ":" owns the more-indented lines after it
function indentTree(ls, ind) {
  const rootN = { kids: [] }, stack = [{ node: rootN, ind: -1 }];
  ls.forEach((l, k) => {
    while (stack[stack.length - 1].ind >= ind[k]) stack.pop();
    const node = { k, t: l.t, kids: [] };
    stack[stack.length - 1].node.kids.push(node);
    if (l.t.endsWith(":")) stack.push({ node, ind: ind[k] });
  });
  return rootN.kids;
}
const hasBreak = n => n.t === "break" || n.kids.some(hasBreak);

function E1Act({ act, onDone, visible }) {
  const R = useRunner();
  const board = useRef(null);
  const serial = useSerial();
  const { r, setR, solved, solve, last } = useRounds(E1.length, onDone);
  const [ind, setInd] = useState(() => E1[0].lines.map(l => l.ind));
  const [never, setNever] = useState([]);
  const [running, setRunning] = useState(false);
  const [cur, setCur] = useState(0);
  const [loops, setLoops] = useState(0);
  const [fb, setFb] = useState(null);
  const p = E1[r];
  const lines = ["from microbit import *", ""].concat(p.lines.map((l, k) => "    ".repeat(ind[k]) + l.t));

  useEffect(() => { board.current.show("HAPPY"); }, []);
  function stop() { R.stop(); setRunning(false); setCur(0); }
  function load(k) {
    stop(); setR(k); setInd(E1[k].lines.map(l => l.ind)); setNever([]);
    serial.clear(); setLoops(0); board.current.clear(); setFb(null);
  }
  useOnHide(visible, () => { if (running) stop(); });

  function toggle(k) {
    const [lo, hi] = p.lines[k].tog;
    stop(); setNever([]); setFb(null);
    setInd(ind.map((v, j) => (j === k ? (v === lo ? hi : lo) : v)));
  }

  async function run() {
    stop(); board.current.clear(); serial.clear(); setLoops(0); setFb(null); setNever([]);
    const err = indentError(p.lines, ind);
    if (err) {
      setCur(E1_OFF + err.k);
      serial.writeErr(`  File "main.py", line ${E1_OFF + err.k}`); serial.writeErr(err.msg);
      setFb({ kind: "bad", html: "Python found an indentation problem before running anything. The highlighted line is where it noticed. Fix it and run again." });
      return;
    }
    const nodes = indentTree(p.lines, ind);
    // Anything after a while True with no break can never be reached
    const nv = [];
    const wi = nodes.findIndex(n => n.t === "while True:");
    if (wi > -1 && !hasBreak(nodes[wi])) nodes.slice(wi + 1).forEach(function walk(n) { nv.push(n.k); n.kids.forEach(walk); });
    setNever(nv);
    const matched = p.lines.every((l, k) => ind[k] === l.target);
    const s = R.start(); setRunning(true);
    let nLoops = 0, count = 0, reported = false;
    const report = () => {
      if (reported) return; reported = true;
      if (matched) {
        setFb({ kind: "ok", html: "<strong>That does what the goal says.</strong> " + (!last ? "Try the next program." : "All programs fixed.") });
        solve(r);
      } else {
        setFb({ kind: "info", html: "<strong>It runs, but it doesn't match the goal yet.</strong> " + p.hint });
      }
    };
    async function exec(list) {
      for (const n of list) {
        setCur(E1_OFF + n.k);
        const t = n.t;
        let m;
        if (t === "while True:") {
          for (;;) {
            await s.sleep(160);
            try { await exec(n.kids); } catch (e) { if (e === BREAK) break; throw e; }
            setLoops(++nLoops);
            if (nLoops === 2) report();
            setCur(E1_OFF + n.k);
          }
        } else if ((m = t.match(/^if count == (\d+):$/))) { await s.sleep(160); if (count === +m[1]) await exec(n.kids); }
        else if (t === "break") { await s.sleep(200); throw BREAK; }
        else if ((m = t.match(/^count = (\d+)$/))) { count = +m[1]; await s.sleep(160); }
        else if (t === "count = count + 1") { count++; await s.sleep(160); }
        else if ((m = t.match(/^display\.show\(Image\.(\w+)\)$/))) { board.current.show(m[1]); await s.sleep(160); }
        else if (t === "display.show(count)") { board.current.showChar(String(count)); await s.sleep(160); }
        else if (t === "display.clear()") { board.current.clear(); await s.sleep(100); }
        else if ((m = t.match(/^sleep\((\d+)\)$/))) await s.sleep(+m[1]);
        else if ((m = t.match(/^display\.scroll\("(.*)"\)$/))) await board.current.scroll(m[1], s, SCROLL);
      }
    }
    try {
      await exec(nodes);
      setCur(0); setRunning(false);
      report();
    } catch (e) { ignoreCancel(e); }
  }

  // An indent button on each line the student may move, a blank pad on the rest
  const prefix = n => {
    const k = n - E1_OFF, l = p.lines[k];
    if (!l || !l.tog) return <span className="indent-pad" />;
    const atLo = ind[k] === l.tog[0];
    return <button type="button" className="indent-btn" aria-label={(atLo ? "Indent" : "Un-indent") + " line " + n} onClick={() => toggle(k)}>{atLo ? "→" : "←"}</button>;
  };
  const lineClass = {}, tags = {};
  never.forEach(k => { lineClass[E1_OFF + k] = "never"; tags[E1_OFF + k] = [{ cls: "never", text: "never runs" }]; });

  return <>
    <RoundPills label={act.roundLabel} count={E1.length} cur={r} solved={solved} onPick={load} />
    <div className="split">
      <div className="side">
        <CodeBox lines={lines} cur={cur} prefix={prefix} lineClass={lineClass} tags={tags} />
        {/* The answer is the fixed code itself, so there's no question strip */}
        <RunBar step={null} status={running ? "running…" : null}>
          <button className="btn primary" type="button" disabled={running} onClick={run}>▶ Run</button>
          <button className="btn" type="button" disabled={!running} onClick={stop}>■ Stop</button>
        </RunBar>
      </div>
      <div className="side">
        <Board ref={board} />
        <Panel title="Goal"><p>{p.goal}</p></Panel>
        <Panel className="stat"><span>Times round the loop</span><strong>{loops}</strong></Panel>
        <Panel title="Serial"><Serial lines={serial.lines} /></Panel>
      </div>
    </div>
    <NextButton show={!last} label={act.nextLabel} onClick={() => load(r + 1)} />
    <Feedback fb={fb} />
  </>;
}

/* ---------- e2: when does it break? ---------- */
function E2Act({ act, onDone, visible }) {
  const R = useRunner();
  const board = useRef(null);
  const serial = useSerial();
  const { r, setR, solved, solve, last } = useRounds(E2.length, onDone);
  const [guess, setGuess] = useState("");
  const [locked, setLocked] = useState(false);
  const [cur, setCur] = useState(0);
  const [vars, setVars] = useState(NO_VARS);
  const [fb, setFb] = useState(null);
  const input = useRef(null), busy = useRef(false);
  const p = E2[r];
  const lines = ["from microbit import *", "", `count = ${p.start}`, "while True:", `    count = count + ${p.step}`, `    if count ${p.op} ${p.limit}:`, "        print(count)", "    else:", "        break", 'display.scroll("Done")'];

  function load(k) {
    R.stop(); busy.current = false; setR(k);
    serial.clear(); setVars(NO_VARS); setCur(0); board.current.clear(); setFb(null);
    setGuess(""); setLocked(false);
  }
  useOnHide(visible, () => { if (busy.current) load(r); });

  async function lockRun() {
    if (guess === "") { setFb({ kind: "bad", html: "Enter a number first." }); input.current.focus(); return; }
    setLocked(true); busy.current = true;
    const s = R.start(), pace = 230;
    const pass = c => (p.op === "<" ? c < p.limit : c <= p.limit);
    let count = p.start, lastPrinted = null, tick = 0;
    const show = () => setVars({ vars: { count }, changed: "count", tick: ++tick });
    try {
      setCur(3); show(); await s.sleep(pace);
      for (;;) {
        setCur(4); await s.sleep(pace);
        count += p.step; setCur(5); show(); await s.sleep(pace);
        setCur(6); await s.sleep(pace);
        if (pass(count)) { setCur(7); serial.write(String(count)); lastPrinted = count; await s.sleep(pace); }
        else { setCur(8); await s.sleep(pace); setCur(9); await s.sleep(pace * 1.6); break; }
      }
      setCur(10);
      await board.current.scroll("Done", s, 90);
      setCur(0);
      const right = +guess === lastPrinted;
      solve(r);
      const opTxt = p.op === "<" ? "&lt;" : "&lt;=";
      const how = `count went ${p.start === 0 ? "" : "from " + p.start + " "}up by ${p.step} each time round. <code>count ${opTxt} ${p.limit}</code> first became False when count reached ${count}, so the loop printed up to ${lastPrinted} and then hit <code>break</code>.` +
        (p.op === "<=" ? ` With <code>&lt;=</code>, ${p.limit} itself still counts.` : count === p.limit ? ` With <code>&lt;</code>, ${p.limit} itself is never printed.` : "");
      setFb({ kind: right ? "ok" : "bad", html: (right ? "<strong>Correct.</strong> " : `<strong>The last number was ${lastPrinted}.</strong> `) + how });
    } catch (e) { ignoreCancel(e); return; }
    busy.current = false;
  }

  return <>
    <RoundPills label={act.roundLabel} count={E2.length} cur={r} solved={solved} onPick={load} />
    <Answer done={locked}>
      <label htmlFor="e2-guess" className="answer-q">Last number printed</label>
      <input type="number" id="e2-guess" ref={input} min="0" max="20" placeholder="?" value={guess} disabled={locked}
        onChange={e => setGuess(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !locked) lockRun(); }} />
      {!locked && <button className="btn primary" type="button" onClick={lockRun}>Lock in &amp; run</button>}
    </Answer>
    <div className="split">
      <CodeBox lines={lines} cur={cur} />
      <div className="side">
        <Board ref={board} />
        <Panel title="Variables"><Vars {...vars} /></Panel>
        <Panel title="Serial"><Serial lines={serial.lines} /></Panel>
      </div>
    </div>
    <NextButton show={!last} label={act.nextLabel} onClick={() => load(r + 1)} />
    <Feedback fb={fb} />
  </>;
}

/* ---------- e3: buttons in the loop ---------- */
const E3_TIMES = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "15", "20"];
const E3_MSGS = ["Hi", "Hello", "Go", "ICT"];

// The program runs by itself whenever the activity is on screen, like the original's running board
function E3Act({ onDone, visible }) {
  const R = useRunner();
  const board = useRef(null);
  const [times, setTimes] = useState("3");
  const [msg, setMsg] = useState("Hi");
  const [running, setRunning] = useState(false);
  const [cur, setCur] = useState(0);
  const [loops, setLoops] = useState(0);
  const [held, setHeld] = useState({ a: false, b: false });
  const [tasks, setTasks] = useState({ a: false, b: false, busy: false });
  const [fb, setFb] = useState(null);
  // The loop reads these while it runs, so they live in refs as well as state
  const heldRef = useRef({ a: false, b: false }), busy = useRef(false), live = useRef(false), cfg = useRef({ times: 3, msg: "Hi" }), nLoops = useRef(0);
  const lines = ["from microbit import *", "", "def flash(times):", "    for i in range(times):", "        display.show(Image.HEART)", "        sleep(200)", "        display.clear()", "        sleep(200)", "",
    "while True:", "    if button_a.is_pressed():", `        flash(${times})`, "    if button_b.is_pressed():", `        display.scroll("${msg}")`];

  useEffect(() => { if (tasks.a && tasks.b && tasks.busy) onDone(); }, [tasks, onDone]);
  const tick = k => setTasks(t => (t[k] ? t : { ...t, [k]: true }));

  async function loop() {
    const s = R.start(); live.current = true; setRunning(true);
    const b = board.current;
    try {
      for (;;) {
        setCur(10); await s.sleep(25);
        setCur(11); await s.sleep(25);
        if (heldRef.current.a) {
          setCur(12); await s.sleep(120);
          busy.current = true;
          for (let i = 0; i < cfg.current.times; i++) {
            setCur(4); await s.sleep(60);
            setCur(5); b.show("HEART"); await s.sleep(60);
            setCur(6); await s.sleep(200);
            setCur(7); b.clear(); await s.sleep(60);
            setCur(8); await s.sleep(200);
          }
          busy.current = false; tick("a");
        }
        setCur(13); await s.sleep(25);
        if (heldRef.current.b) {
          setCur(14); busy.current = true;
          await b.scroll(cfg.current.msg, s, 100);
          busy.current = false; tick("b");
        }
        setLoops(++nLoops.current);
      }
    } catch (e) { busy.current = false; ignoreCancel(e); }
  }
  function stop() { R.stop(); live.current = false; busy.current = false; setRunning(false); setCur(0); if (board.current) board.current.clear(); }

  // Start when the activity comes on screen, stop when it leaves
  useEffect(() => {
    if (!visible) return undefined;
    loop();
    return stop;
  }, [visible]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { board.current.show("HEART"); }, []);

  function press(k, on) {
    if (!on && !heldRef.current[k]) return;
    heldRef.current = { ...heldRef.current, [k]: on };
    setHeld(heldRef.current);
    if (on && busy.current && live.current) {
      setFb({ kind: "info", html: `<strong>Button ${k.toUpperCase()} pressed while the loop was busy.</strong> The loop only checks the buttons on lines 11 and 13. Until the current job finishes, nothing looks at the button, so a quick press is missed. Hold it down and it gets picked up once the loop comes back round.` });
      tick("busy");
    }
  }
  // The A and B keys press the board's buttons while this activity is on screen (not while typing)
  useEffect(() => {
    if (!visible) return;
    const down = e => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
      const k = e.key.toLowerCase();
      if (k === "a" || k === "b") press(k, true);
    };
    const up = e => { const k = e.key.toLowerCase(); if (k === "a" || k === "b") press(k, false); };
    document.addEventListener("keydown", down);
    document.addEventListener("keyup", up);
    return () => { document.removeEventListener("keydown", down); document.removeEventListener("keyup", up); };
  }, [visible]); // eslint-disable-line react-hooks/exhaustive-deps

  // Changing a value restarts the program with it, as the original did
  function pick(key, v) {
    if (key === "times") { setTimes(v); cfg.current = { ...cfg.current, times: +v }; }
    else { setMsg(v); cfg.current = { ...cfg.current, msg: v }; }
    const was = live.current;
    stop();
    if (was) loop();
  }

  return <>
    <div className="split">
      <div className="side">
        <CodeBox lines={lines} cur={cur} />
        {/* A sandbox with no question: the program runs by itself, these just stop and restart it */}
        <RunBar step={null} status={running ? "running…" : "stopped"}>
          <button className="btn" type="button" onClick={() => (running ? stop() : loop())}>{running ? "■ Stop program" : "▶ Start program"}</button>
        </RunBar>
      </div>
      <div className="side">
        <Board ref={board} onButton={press} held={held} />
        <Panel className="stat"><span>Times round the loop <small>(slowed down)</small></span><strong>{loops}</strong></Panel>
        <Panel title="Try this">
          <ul className="goals">
            <li className={cx(tasks.a && "met")}>Press A to call <code>flash(times)</code></li>
            <li className={cx(tasks.b && "met")}>Press B to scroll the message</li>
            <li className={cx(tasks.busy && "met")}>Press a button while the loop is busy</li>
          </ul>
        </Panel>
      </div>
    </div>
    <div className="controls">
      <label htmlFor="e3-times">flash(</label>
      <select id="e3-times" value={times} onChange={e => pick("times", e.target.value)}>{E3_TIMES.map(o => <option key={o}>{o}</option>)}</select>
      <label htmlFor="e3-msg">) · scroll</label>
      <select id="e3-msg" value={msg} onChange={e => pick("msg", e.target.value)}>{E3_MSGS.map(o => <option key={o}>{o}</option>)}</select>
    </div>
    <Feedback fb={fb} />
  </>;
}

export default {
  v1: V1Act,
  v2: V2Act,
  v3: V3Act,
  f1: F1Act,
  f2: F2Act,
  f3: F3Act,
  f4: F4Act,
  e1: E1Act,
  e2: E2Act,
  e3: E3Act,
};
