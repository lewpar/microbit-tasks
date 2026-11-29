/* One-off activities for the Selection Lab, by activity id:
   s1 Which path runs?, s2 Find the boundary, s3 Ask the user,
   l1 Belongs to the if, or the loop?, l2 Sensor lab. Their programs and rounds are in custom-data.js. */
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Board from "../../components/Board.jsx";
import { Answer, CodeBox, Feedback, NextButton, OptionRow, Panel, RoundPills, RunBar, Serial, cx, useOnHide, useRounds, useRunner, useSerial } from "../../components/ui.jsx";
import { esc } from "../../lib/highlight.js";
import { compile, execute } from "../../lib/python.js";
import { setSound, tone } from "../../lib/microbit.js";
import { L1, L2, S1, S2, S3 } from "./custom-data.js";
import "./custom.css";

/* ---------- shared pieces: sound switch, speaker, sensors ---------- */

// The original page had one Sound on/off switch in its header. Here each speaker panel has one,
// and they all share this state so they stay in step.
let soundOn = false;
const soundSubs = new Set();
const soundStore = {
  get: () => soundOn,
  sub: fn => { soundSubs.add(fn); return () => soundSubs.delete(fn); },
  toggle: () => { soundOn = !soundOn; setSound(soundOn); soundSubs.forEach(fn => fn()); }
};
function SoundToggle() {
  const on = useSyncExternalStore(soundStore.sub, soundStore.get);
  return <button className="sound-btn" type="button" aria-pressed={on} onClick={soundStore.toggle}>{on ? "Sound on" : "Sound off"}</button>;
}

// The simulated speaker: lights up while a note plays and counts the beeps.
function useSpeaker() {
  const [st, setSt] = useState({ on: false, note: "Silent", beeps: 0 });
  const beeps = useRef(0), timer = useRef(null);
  const api = useRef(null);
  if (!api.current) api.current = {
    play(freq, ms) {
      beeps.current++;
      setSt({ on: true, note: `♪ ${freq} Hz · ${ms} ms`, beeps: beeps.current });
      tone(freq, ms);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setSt(x => ({ ...x, on: false })), ms);
    },
    reset() { beeps.current = 0; clearTimeout(timer.current); setSt({ on: false, note: "Silent", beeps: 0 }); }
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  return { ...api.current, st };
}
function SpeakerPanel({ sp }) {
  const { on, note, beeps } = sp.st;
  return (
    <div className="panel">
      <div className="sel-panel-head"><p className="panel-title">Speaker</p><SoundToggle /></div>
      <div className={cx("speaker", on && "on")}>
        <span className="cone" /><span>{note}</span><span className="count">{beeps === 1 ? "1 beep" : beeps + " beeps"}</span>
      </div>
    </div>
  );
}

// Buttons and sensors the program reads. s is the live object handed to execute(); the state copies redraw the controls.
const SENSOR_ROWS = { light: ["Light level", 0, 255], pin1: ["Pin 1 (distance)", 0, 1023], clap: ["Clap loudness", 0, 255] };
function useSensors() {
  const s = useRef(null);
  if (!s.current) s.current = { a: false, b: false, aLatch: false, bLatch: false, light: 60, pin1: 800, clap: 200, threshold: 150, loud: false, temp: 21 };
  const [vals, setVals] = useState({ light: 60, pin1: 800, clap: 200 });
  const [held, setHeld] = useState({});
  const [clapMsg, setClapMsg] = useState("");
  const onClap = useRef(null);
  return {
    s: s.current, vals, held, clapMsg, onClap,
    set(k, v) { s.current[k] = v; setVals(x => ({ ...x, [k]: v })); },
    press(k, on) { s.current[k] = on; if (on) s.current[k + "Latch"] = true; setHeld(h => ({ ...h, [k]: on })); },
    // A clap only counts as loud when it's louder than the threshold the program set
    clap() {
      const x = s.current, loud = x.clap > x.threshold;
      if (loud) x.loud = true;
      setClapMsg(loud ? `Loud (${x.clap} > ${x.threshold})` : `Too quiet (${x.clap} ≤ ${x.threshold})`);
      if (onClap.current) onClap.current(loud);
    }
  };
}
function SensorPanel({ sens, show, id }) {
  return (
    <div className="panel" hidden={!show.length}>
      <p className="panel-title">Sensors</p>
      <div className="sensors">
        {["light", "pin1", "clap"].filter(k => show.includes(k)).map(k => {
          const [label, min, max] = SENSOR_ROWS[k], sid = `${id}-${k}`;
          return [
            <div className="sensor" key={k}>
              <label htmlFor={sid}>{label}</label>
              <input type="range" id={sid} min={min} max={max} value={sens.vals[k]} onChange={e => sens.set(k, +e.target.value)} />
              <output htmlFor={sid}>{sens.vals[k]}</output>
            </div>,
            k === "clap" && <div className="sensor-row" key="clapbtn">
              <button className="btn small" type="button" onClick={sens.clap}>👏 Clap</button>
              <span className="tip" aria-live="polite">{sens.clapMsg}</span>
            </div>
          ];
        })}
      </div>
    </div>
  );
}

// While a program runs, the A and B keys press the board's buttons (not while typing in a field).
function useButtonKeys(active, press) {
  const pressRef = useRef(press);
  pressRef.current = press;
  useEffect(() => {
    if (!active) return;
    const down = e => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
      const k = e.key.toLowerCase();
      if (k === "a" || k === "b") pressRef.current(k, true);
    };
    const up = e => { const k = e.key.toLowerCase(); if (k === "a" || k === "b") pressRef.current(k, false); };
    document.addEventListener("keydown", down);
    document.addEventListener("keyup", up);
    return () => { document.removeEventListener("keydown", down); document.removeEventListener("keyup", up); };
  }, [active]);
}

const setCond = setConds => (n, v) => setConds(c => (c[n] === v ? c : { ...c, [n]: v }));

/* ---------- s1: which path runs? ---------- */
function S1Act({ act, onDone, visible }) {
  const R = useRunner();
  const board = useRef(null);
  const sp = useSpeaker();
  const serial = useSerial();
  const { r, setR, solved, solve, last } = useRounds(S1.length, onDone);
  const [cur, setCur] = useState(0);
  const [conds, setConds] = useState({});
  const [marks, setMarks] = useState(null); // null: not answered; then option index → "picked" | "right" | "wrong"
  const [fb, setFb] = useState(null);
  const running = useRef(false);
  const p = S1[r];

  function load(k) {
    R.stop(); running.current = false; setR(k);
    serial.clear(); board.current.clear(); sp.reset();
    setCur(0); setConds({}); setMarks(null); setFb(null);
  }
  // Leaving the topic mid-run starts the program again from scratch
  useOnHide(visible, () => { if (running.current) load(r); });

  async function choose(i) {
    if (marks) return;
    setMarks({ [i]: "picked" });
    setFb({ kind: "info", html: "Running the program…" });
    const s = R.start();
    setConds({});
    running.current = true;
    const res = await execute(p.lines, {
      board: board.current, speaker: sp, sensors: {}, serial: serial.write, serialErr: serial.writeErr,
      mark: setCur, cond: setCond(setConds), pace: 450
    }, s);
    if (res === "stopped") return;
    running.current = false;
    const right = i === p.a;
    setMarks(right ? { [i]: "right" } : { [p.a]: "right", [i]: "wrong" });
    setFb({ kind: right ? "ok" : "bad", html: (right ? "<strong>Correct.</strong> " : `<strong>It was "${esc(p.opts[p.a])}".</strong> `) + p.why });
    solve(r);
  }

  return <>
    <RoundPills label={act.roundLabel} count={S1.length} cur={r} solved={solved} onPick={load} />
    <Answer label="What will it do?" done={marks !== null}>
      <OptionRow opts={p.opts} marks={marks || {}} disabled={marks !== null} onPick={choose} />
    </Answer>
    <div className="split">
      <CodeBox lines={p.lines} cur={cur} conds={conds} />
      <div className="side">
        <Board ref={board} />
        <SpeakerPanel sp={sp} />
        <Panel title="Serial"><Serial lines={serial.lines} /></Panel>
      </div>
    </div>
    <NextButton show={!last} label={act.nextLabel} onClick={() => load(r + 1)} />
    <Feedback fb={fb} />
  </>;
}

/* ---------- s2: find the boundary ---------- */
// Works out, without running anything, which conditions are checked for a value and which block would run.
// The programs only compare the one variable with a number, so a small evaluator is enough.
const CMP = { ">=": (a, b) => a >= b, "<=": (a, b) => a <= b, ">": (a, b) => a > b, "<": (a, b) => a < b, "==": (a, b) => a === b };
function previewIf(lines, value) {
  let nodes;
  try { nodes = compile(lines); } catch (e) { return { conds: {}, will: {} }; }
  const ifNode = nodes.find(n => n.kind === "if"), conds = {};
  let chosen = null;
  for (const br of ifNode.branches) {
    const m = lines[br.line - 1].match(/(?:if|elif)\s+\w+\s*(>=|<=|>|<|==)\s*(-?\d+)\s*:/);
    const v = !!m && CMP[m[1]](value, +m[2]);
    conds[br.line] = v;
    if (v) { chosen = br; break; }
  }
  const kids = chosen ? chosen.kids : ifNode.elseKids || [];
  return { conds, will: Object.fromEntries(kids.map(k => [k.line, "will"])) };
}

function S2Act({ act, onDone, visible }) {
  const R = useRunner();
  const board = useRef(null);
  const { r, setR, solved, solve, last } = useRounds(S2.length, onDone);
  const [val, setVal] = useState(S2[0].start);
  const [met, setMet] = useState(() => S2.map(p => p.targets.map(() => false)));
  const [cur, setCur] = useState(0);
  const [fb, setFb] = useState(null);
  const p = S2[r];
  const lines = ["from microbit import *", "", `${p.v} = ${val}`].concat(p.body);
  const pv = previewIf(lines, val);

  function load(k) {
    R.stop(); setR(k); setVal(S2[k].start); setCur(0);
    board.current.clear(); setFb(null);
  }
  useOnHide(visible, () => { R.stop(); setCur(0); });

  async function run() {
    R.stop();
    const s = R.start(), v = val;
    let shown = null;
    const res = await execute(lines, {
      board: board.current, speaker: { play() {} }, sensors: {}, serial() {}, serialErr() {},
      mark: setCur, cond() {}, pace: 220, onScroll: t => { shown = t; }
    }, s);
    if (res !== "ok") return;
    const m = met[r].slice();
    const hit = p.targets.findIndex((t, i) => !m[i] && t[1] === shown && t[2] === v);
    if (hit > -1) {
      m[hit] = true;
      setFb({ kind: "ok", html: `<strong>Target hit.</strong> ${esc(p.targets[hit][0])}: ${p.v} = ${v}.` });
    } else {
      const sameWord = p.targets.find(t => t[1] === shown);
      setFb({ kind: "info", html: sameWord
        ? `It showed ${esc(shown)} with ${p.v} = ${v}. That isn't the exact boundary yet: try one number higher or lower and watch the True/False tags.`
        : `It showed ${esc(shown)} with ${p.v} = ${v}.` });
    }
    setMet(all => all.map((x, j) => (j === r ? m : x)));
    if (m.every(Boolean)) {
      solve(r);
      if (r < S2.length - 1) setFb({ kind: "ok", html: "<strong>All targets found.</strong> Try the next program." });
    }
  }

  const sid = act.id + "-value";
  return <>
    <RoundPills label={act.roundLabel} count={S2.length} cur={r} solved={solved} onPick={load} />
    <div className="split">
      <div className="side">
        <CodeBox lines={lines} cur={cur} conds={pv.conds} lineClass={pv.will} />
        {/* The slider sets the value on line 3, so it sits with Run under the code */}
        <RunBar step={null}>
          <span className="slider-row">
            <label htmlFor={sid}>{p.v}</label>
            <input type="range" id={sid} min={p.min} max={p.max} value={val} onChange={e => { R.stop(); setCur(0); setVal(+e.target.value); }} />
            <output htmlFor={sid}>{val}</output>
          </span>
          <button className="btn primary" type="button" onClick={run}>▶ Run</button>
        </RunBar>
      </div>
      <div className="side">
        <Board ref={board} />
        <Panel title="Targets">
          <ul className="goals">{p.targets.map((t, i) => <li key={i} className={met[r][i] ? "met" : ""}>{t[0]}</li>)}</ul>
        </Panel>
      </div>
    </div>
    <NextButton show={!last} label={act.nextLabel} onClick={() => load(r + 1)} />
    <Feedback fb={fb} />
  </>;
}

/* ---------- s3: ask the user (input) ---------- */
const NAMES = ["mohammed", "lewis", "anh"];
function S3Act({ act, onDone, visible }) {
  const R = useRunner();
  const board = useRef(null);
  const { r, setR, solved, solve, last } = useRounds(S3.length, onDone);
  const [noInt, setNoInt] = useState(false);
  const [met, setMet] = useState(() => S3.map(p => p.targets.map(() => false)));
  const [out, setOut] = useState([]); // serial text pieces: { text, err }. A prompt and its answer share a line, like a real terminal.
  const [asking, setAsking] = useState(false);
  const [answer, setAnswer] = useState("");
  const [cur, setCur] = useState(0);
  const [conds, setConds] = useState({});
  const [fb, setFb] = useState(null);
  const pending = useRef(null), answerEl = useRef(null), serialEl = useRef(null);
  const p = S3[r];
  const lines = p.lines(noInt);

  useEffect(() => { if (asking && answerEl.current) answerEl.current.focus(); }, [asking]);
  useEffect(() => { if (serialEl.current) serialEl.current.scrollTop = serialEl.current.scrollHeight; }, [out]);

  function reset() { R.stop(); pending.current = null; setAsking(false); setCur(0); setConds({}); }
  function load(k) { reset(); setR(k); setNoInt(false); setOut([]); board.current.clear(); setFb(null); }
  useOnHide(visible, () => { if (pending.current) load(r); });

  function submit(e) {
    e.preventDefault();
    if (!pending.current) return;
    const fn = pending.current;
    pending.current = null;
    setOut(o => [...o, { text: answer + "\n" }]);
    setAsking(false);
    fn(answer);
  }

  async function run() {
    reset(); setOut([]); board.current.clear(); setFb(null);
    const s = R.start(), o = { shown: null, error: null, typed: "" };
    const res = await execute(lines, {
      board: board.current, speaker: { play() {} }, sensors: {}, pace: 260,
      serial: t => setOut(x => [...x, { text: t + "\n" }]), serialErr: t => setOut(x => [...x, { text: t + "\n", err: true }]),
      mark: setCur, cond: setCond(setConds),
      onScroll: t => { o.shown = t; }, onError: e => { o.error = e.type; },
      input: prompt => new Promise(resolve => {
        setOut(x => [...x, { text: prompt }]);
        setAnswer(""); setAsking(true);
        pending.current = v => { o.typed = v; resolve(v); };
      })
    }, s);
    if (res === "stopped") return;
    const m = met[r].slice();
    const hits = p.targets.map((t, i) => (!m[i] && t[1](o) ? i : -1)).filter(i => i > -1);
    hits.forEach(i => (m[i] = true));
    setMet(all => all.map((x, j) => (j === r ? m : x)));
    if (o.error === "TypeError") setFb({ kind: "info", html: "<strong>TypeError.</strong> input() always gives back text, even when you type a number. Python can't compare the text \"17\" with the number 18. That's why we wrap it: <code>int(input(...))</code>." });
    else if (o.error === "ValueError") setFb({ kind: "info", html: "<strong>ValueError.</strong> int() can only turn whole-number text into a number. Try typing digits only." });
    else if (hits.length) setFb({ kind: "ok", html: "<strong>Target hit:</strong> " + hits.map(i => esc(p.targets[i][0])).join(", ") + "." });
    else if (r === 1 && o.typed && NAMES.includes(o.typed.toLowerCase()) && o.typed !== o.typed.toLowerCase() && /^Hello/.test(o.shown || ""))
      setFb({ kind: "info", html: 'Close! The comparison is case-sensitive, so the capital letters must match exactly: "Mohammed", "Lewis" or "Anh".' });
    else setFb({ kind: "info", html: "That worked, but it didn't hit a new target. Try a different answer." });
    if (m.every(Boolean)) solve(r);
  }

  const aid = act.id + "-answer", cid = act.id + "-noint";
  return <>
    <RoundPills label={act.roundLabel} count={S3.length} cur={r} solved={solved} onPick={load} />
    <div className="split">
      <div className="side">
        <CodeBox lines={lines} cur={cur} conds={conds} />
        {/* Removing int() changes the program, so it lives with Run */}
        <RunBar step={null} status={asking ? "waiting for input…" : null}>
          <button className="btn primary" type="button" onClick={run}>▶ Run</button>
          {p.intToggle && <label className="ch-done" htmlFor={cid}>
            <input type="checkbox" id={cid} checked={noInt} onChange={e => { reset(); setNoInt(e.target.checked); setFb(null); }} /> Remove <code>int()</code>
          </label>}
        </RunBar>
      </div>
      <div className="side">
        <Board ref={board} />
        <Panel title="Serial">
          <pre className="serial" ref={serialEl}>{out.map((x, i) => (x.err ? <span key={i} className="err">{x.text}</span> : <span key={i}>{x.text}</span>))}</pre>
          {asking && <form className="ask" onSubmit={submit}>
            <label className="sr-only" htmlFor={aid}>Your answer</label>
            <input type="text" id={aid} ref={answerEl} autoComplete="off" placeholder="type here" value={answer} onChange={e => setAnswer(e.target.value)} />
            <button className="btn small primary" type="submit">Enter</button>
          </form>}
        </Panel>
        <Panel title="Targets">
          <ul className="goals">{p.targets.map((t, i) => <li key={i} className={met[r][i] ? "met" : ""}>{t[0]}</li>)}</ul>
        </Panel>
      </div>
    </div>
    <NextButton show={!last} label={act.nextLabel} onClick={() => load(r + 1)} />
    <Feedback fb={fb} />
  </>;
}

/* ---------- l1: belongs to the if, or the loop? ---------- */
function L1Act({ act, onDone, visible }) {
  const R = useRunner();
  const board = useRef(null);
  const sp = useSpeaker();
  const sens = useSensors();
  const serial = useSerial();
  const { r, setR, solved, solve, last } = useRounds(L1.length, onDone);
  const [ind, setInd] = useState(() => L1[0].lines.map(l => l.ind));
  const [running, setRunning] = useState(false);
  const [loops, setLoops] = useState(0);
  const [cur, setCur] = useState(0);
  const [conds, setConds] = useState({});
  const [fb, setFb] = useState(null);
  const p = L1[r];
  const lines = p.lines.map((l, k) => "    ".repeat(ind[k]) + l.t);
  useButtonKeys(running, sens.press);

  function stop() { R.stop(); setRunning(false); setCur(0); }
  function load(k) {
    stop(); setR(k); setInd(L1[k].lines.map(l => l.ind));
    serial.clear(); setLoops(0); board.current.clear(); sp.reset(); setConds({}); setFb(null);
  }
  useOnHide(visible, () => { if (running) stop(); });

  function move(k) {
    const [lo, hi] = p.lines[k].tog;
    stop(); setConds({}); setFb(null);
    setInd(x => x.map((v, j) => (j === k ? (v === lo ? hi : lo) : v)));
  }

  async function run() {
    stop(); setConds({});
    serial.clear(); setLoops(0); board.current.clear(); sp.reset(); setFb(null);
    const s = R.start();
    setRunning(true);
    let n = 0;
    const res = await execute(lines, {
      board: board.current, sensors: sens.s, speaker: sp, serial: serial.write, serialErr: serial.writeErr,
      mark: setCur, cond: setCond(setConds), pace: 40, loopPace: 30,
      onLoop: () => setLoops(++n)
    }, s);
    if (res === "error") {
      R.stop(); setRunning(false);
      setFb({ kind: "bad", html: "Python found a problem before the program could run properly. The highlighted line is where it noticed. Fix the indentation and run again." });
    } else if (res === "ok") setRunning(false);
  }

  function check() {
    if (p.lines.every((l, k) => ind[k] === l.target)) {
      setFb({ kind: "ok", html: "<strong>That matches the goal.</strong> Run it and test it with the buttons or sensors to see the difference." + (!last ? " Then try the next program." : "") });
      solve(r);
    } else setFb({ kind: "info", html: "<strong>Not yet.</strong> " + p.hint });
  }

  // Movable lines get an → / ← button; the rest get a spacer so the code stays lined up
  const prefix = n => {
    const k = n - 1, l = p.lines[k];
    if (!l || !l.tog) return <span className="indent-pad" />;
    const atLo = ind[k] === l.tog[0];
    return <button type="button" className="indent-btn" aria-label={(atLo ? "Indent" : "Un-indent") + " line " + n}
      onClick={e => { e.stopPropagation(); move(k); }}>{atLo ? "→" : "←"}</button>;
  };

  return <>
    <RoundPills label={act.roundLabel} count={L1.length} cur={r} solved={solved} onPick={load} />
    <div className="split">
      <div className="side">
        <CodeBox lines={lines} cur={cur} conds={conds} prefix={prefix} />
        <RunBar step={null} status={running ? "running…" : null}>
          <button className="btn primary" type="button" disabled={running} onClick={run}>▶ Run</button>
          <button className="btn" type="button" disabled={!running} onClick={stop}>■ Stop</button>
          <button className="btn" type="button" onClick={check}>Check against the goal</button>
        </RunBar>
      </div>
      <div className="side">
        <Panel title="Goal"><p>{p.goal}</p></Panel>
        <Board ref={board} onButton={sens.press} held={sens.held} />
        <SensorPanel sens={sens} show={p.sensors} id={act.id} />
        <SpeakerPanel sp={sp} />
        <Panel className="stat"><span>Times round the loop</span><strong>{loops}</strong></Panel>
        <Panel title="Serial"><Serial lines={serial.lines} /></Panel>
      </div>
    </div>
    <NextButton show={!last} label={act.nextLabel} onClick={() => load(r + 1)} />
    <Feedback fb={fb} />
  </>;
}

/* ---------- l2: sensor lab ---------- */
const L2_NAMES = { buttons: "Button beeps", obstacle: "Obstacle alarm", clap: "Clap detector (V2)", light: "Light alarm", random: "Random directions" };
const L2_HELP = {
  buttons: "Press Run, then hold button A (or the A key).",
  obstacle: "Press Run, then drag the pin 1 reading down. A low reading means something is close.",
  clap: "Press Run, then press Clap. Change the clap loudness to see when it counts as loud.",
  light: "Press Run, then drag the light level up.",
  random: "Press Run and watch. Each loop picks a new random number."
};
const L2_GOALS = [
  ["buttons", "Button beeps: press A to hear two beeps"],
  ["obstacle", "Obstacle alarm: bring something close to pin 1"],
  ["clap", "Clap detector: clap loud enough to set it off"],
  ["quiet", "Clap detector: clap too quietly to set it off"],
  ["light", "Light alarm: make it bright enough for the tone"],
  ["random", "Random directions: see all four letters"],
  ["param", "Change a threshold, then set the program off again"]
];

function L2Act({ act, onDone, visible }) {
  const R = useRunner();
  const board = useRef(null);
  const sp = useSpeaker();
  const sens = useSensors();
  const [which, setWhich] = useState("buttons");
  const [param, setParam] = useState(null);
  const [running, setRunning] = useState(false);
  const [tasks, setTasks] = useState({});
  const [cur, setCur] = useState(0);
  const [conds, setConds] = useState({});
  const [fb, setFb] = useState({ kind: "info", html: L2_HELP.buttons });
  const seen = useRef(new Set()), paramChanged = useRef(false), tasksNow = useRef({}), live = useRef({ running: false, which: "buttons" });
  const prog = L2[which];
  const lines = prog.lines(param);
  live.current = { running, which };
  useButtonKeys(running, sens.press);

  useEffect(() => { if (L2_GOALS.every(([k]) => tasks[k])) onDone(); }, [tasks, onDone]);
  const tick = k => { if (tasksNow.current[k]) return false; tasksNow.current = { ...tasksNow.current, [k]: true }; setTasks(tasksNow.current); return true; };

  // A clap that isn't loud enough is its own task while the clap detector runs
  sens.onClap.current = loud => {
    if (!live.current.running || live.current.which !== "clap") return;
    if (!loud && tick("quiet")) setFb({ kind: "info", html: "<strong>Too quiet.</strong> The clap wasn't louder than the threshold, so was_event() stays False." });
  };

  function stop() { R.stop(); setRunning(false); setCur(0); board.current && board.current.clear(); }
  useOnHide(visible, () => { if (running) stop(); });

  function pick(k) {
    stop();
    setWhich(k);
    setParam(L2[k].param ? L2[k].param.def : null);
    paramChanged.current = false;
    sp.reset(); setConds({});
    setFb({ kind: "info", html: L2_HELP[k] });
  }

  async function run(k = which, v = param) {
    stop(); setConds({}); sp.reset();
    Object.assign(sens.s, { loud: false, aLatch: false, bLatch: false });
    const s = R.start();
    setRunning(true);
    await execute(L2[k].lines(v), {
      board: board.current, sensors: sens.s, speaker: sp, serial() {}, serialErr() {},
      mark: setCur, cond: setCond(setConds), pace: 40, loopPace: 30,
      onPitch: () => {
        if (k !== "random" && tick(k)) setFb({ kind: "ok", html: "<strong>It reacted.</strong> The condition became True, so the indented code ran." });
        if (paramChanged.current && k !== "random") tick("param");
      },
      onScroll: t => {
        if (k !== "random") return;
        seen.current.add(t);
        if (seen.current.size === 4 && tick("random")) setFb({ kind: "ok", html: "<strong>All four directions seen.</strong> randint picks a new number every time round the loop." });
      }
    }, s);
  }

  function changeParam(v) {
    const was = running;
    stop(); paramChanged.current = true; setParam(v); setConds({});
    if (was) run(which, v);
  }

  return <>
    {/* Choosing a program swaps the code, so the picker stays above it */}
    <div className="controls">
      <label htmlFor={act.id + "-prog"}>Program</label>
      <select id={act.id + "-prog"} value={which} onChange={e => pick(e.target.value)}>
        {Object.keys(L2).map(k => <option key={k} value={k}>{L2_NAMES[k]}</option>)}
      </select>
    </div>
    <div className="split">
      <div className="side">
        <CodeBox lines={lines} cur={cur} conds={conds} />
        {/* The threshold restarts a running program, so it sits with Run and Stop */}
        <RunBar step={null} status={running ? "running…" : null}>
          <button className="btn primary" type="button" disabled={running} onClick={() => run()}>▶ Run</button>
          <button className="btn" type="button" disabled={!running} onClick={stop}>■ Stop</button>
          {prog.param && <span className="sel-param">
            <label htmlFor={act.id + "-param"}>{prog.param.label}</label>
            <select id={act.id + "-param"} value={param} onChange={e => changeParam(+e.target.value)}>
              {prog.param.values.map(v => <option key={v} value={v}>{v}</option>)}
            </select>
          </span>}
        </RunBar>
      </div>
      <div className="side">
        <Board ref={board} onButton={sens.press} held={sens.held} />
        <SensorPanel sens={sens} show={prog.sensors} id={act.id} />
        <SpeakerPanel sp={sp} />
        <Panel title="Try this">
          <ul className="goals">{L2_GOALS.map(([k, t]) => <li key={k} className={tasks[k] ? "met" : ""}>{t}</li>)}</ul>
        </Panel>
      </div>
    </div>
    <Feedback fb={fb} />
  </>;
}

export default { s1: S1Act, s2: S2Act, s3: S3Act, l1: L1Act, l2: L2Act };
