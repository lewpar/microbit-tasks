/* Activities about data: CastPicker (pick the conversion), InputLab (input() is always text), StringExplorer, LenCounter,
   IndexClicker, ListPlayground and Logger (lists), FilePredict and ModePicker (files on the micro:bit). */
import "./data.css";
import { useEffect, useMemo, useRef, useState } from "react";
import Board from "../components/Board.jsx";
import { CODE_HINT, useCodeLines } from "../components/Tooltip.jsx";
import { Answer, CodeBox, Feedback, NextButton, OptionRow, Panel, RoundPills, RunBar, Serial, cx, useOnHide, useRounds, useRunner, useSerial } from "../components/ui.jsx";
import { esc, hl } from "../lib/highlight.js";
import { CANCEL } from "../lib/microbit.js";
import { MB_HEAD, execute } from "../lib/python.js";

/* ---------- values, shown the way Python shows them ---------- */
// Matches the interpreter: floats are objects with .f (so 5.0 stays a float), lists are arrays, open files have .file.
const isF = v => !!v && typeof v === "object" && "f" in v;
const typeOf = v => (v && v.file ? "TextIOWrapper" : Array.isArray(v) ? "list" : isF(v) ? "float" : typeof v === "string" ? "str" : typeof v === "boolean" ? "bool"
  : v === null || v === undefined ? "NoneType" : v && v.cls ? "type" : typeof v === "number" ? (Number.isInteger(v) ? "int" : "float") : "object");
// Python's repr of a string: single quotes unless the text has a ' and no "
const strRepr = s => { const q = s.includes("'") && !s.includes('"') ? '"' : "'"; return q + s.replace(/\\/g, "\\\\").split(q).join("\\" + q).replace(/\n/g, "\\n") + q; };
function pyStr(v) {
  if (v && v.file) return `<io.TextIOWrapper name='${v.name}' mode='${v.mode}'>`;
  if (Array.isArray(v)) return "[" + v.map(pyRepr).join(", ") + "]";
  if (isF(v)) return Number.isInteger(v.f) ? v.f.toFixed(1) : String(v.f);
  if (v === true) return "True";
  if (v === false) return "False";
  if (v === null || v === undefined) return "None";
  if (v && v.cls) return `<class '${v.cls}'>`;
  return String(v);
}
const pyRepr = v => (typeof v === "string" ? strRepr(v) : pyStr(v));
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

// The Variables panel with a type pill on each name: the point of the data types lab
function TypedVars({ vars, changed, tick }) {
  const names = Object.keys(vars);
  if (!names.length) return <div className="vars"><span className="empty">No variables yet</span></div>;
  return (
    <div className="vars">
      {names.map(n => {
        const t = typeOf(vars[n]);
        return (
          <div key={n === changed ? `${n}-${tick}` : n} className={cx("var", n === changed && "changed")}>
            <b>{n} <i className={"type type-" + t}>{t}</i></b><span>{pyRepr(vars[n])}</span>
          </div>
        );
      })}
    </div>
  );
}

// A list as a row of boxes with its index under each one. With onClick each box is a button.
function ListBoxes({ items, highlight, hlKey = 0, onClick }) {
  if (!items.length) return <div className="lboxes"><span className="empty">[] (an empty list)</span></div>;
  return (
    <div className="lboxes">
      {items.map((v, i) => {
        // A new key restarts the highlight animation
        const key = i === highlight ? `${i}-${hlKey}` : i, cls = cx("lbox", i === highlight && "hl");
        const body = <><b>{typeof v === "string" ? v : pyStr(v)}</b><i>{i}</i></>;
        return onClick
          ? <button key={key} className={cls} type="button" aria-label={`Index ${i}: ${pyRepr(v)}`} onClick={() => onClick(i)}>{body}</button>
          : <div key={key} className={cls}>{body}</div>;
      })}
    </div>
  );
}

/* ---------- running a program ---------- */
// The code's current line and True/False tags, the board, the serial pane and the variables, as in runActivities.
function useProgram() {
  const R = useRunner();
  const board = useRef(null);
  const serial = useSerial();
  const [cur, setCur] = useState(0);
  const [conds, setConds] = useState({});
  const [vars, setVars] = useState({ vars: {}, changed: null, tick: 0 });
  const busy = useRef(false);
  function reset() {
    R.stop(); busy.current = false;
    serial.clear(); setCur(0); setConds({}); setVars({ vars: {}, changed: null, tick: 0 });
    board.current && board.current.clear();
  }
  function env(extra) {
    return {
      board: board.current, speaker: { play() {} }, sensors: {},
      serial: serial.write, serialErr: serial.writeErr,
      mark: setCur, cond: (n, v) => setConds(c => ({ ...c, [n]: v })),
      onVars: (v, changed) => setVars(p => ({ vars: { ...v }, changed, tick: p.tick + 1 })),
      ...extra
    };
  }
  return { R, board, serial, cur, setCur, conds, setConds, vars, setVars, busy, reset, env };
}

// Targets ticked off as they're met (the original pages' goal lists)
function Goals({ labels, met }) {
  return <ul className="goals">{labels.map((t, i) => <li key={i} className={met[i] ? "met" : ""}>{t}</li>)}</ul>;
}

/* ---------- Type casting: pick the expression that replaces ??? ---------- */
// Every choice runs, so a wrong one shows exactly what it prints (or the error it causes).
export function CastPicker({ act, data, onDone, visible }) {
  const P = useProgram();
  const { r, setR, solved, solve, last } = useRounds(data.length, onDone);
  const [expr, setExpr] = useState(null);
  const [marks, setMarks] = useState({});
  const [fb, setFb] = useState(null);
  const rd = data[r];
  const prog = e => MB_HEAD.concat(rd.setup, [`print(${e})`]);
  const right = marks[rd.a] === "right";

  function load(k) { P.reset(); setR(k); setExpr(null); setMarks({}); setFb(null); }
  useOnHide(visible, () => { if (P.busy.current) load(r); });

  async function choose(i) {
    if (P.busy.current) return;
    P.busy.current = true;
    const lines = prog(rd.opts[i]), s = P.R.start();
    setExpr(rd.opts[i]);
    P.serial.clear(); P.setConds({});
    const res = await execute(lines, P.env({ cond() {}, pace: 260 }), s);
    P.busy.current = false;
    if (res === "stopped") return;
    if (i === rd.a) {
      setMarks(m => ({ ...m, [i]: "right" }));
      setFb({ kind: "ok", html: "<strong>That meets the goal.</strong> " + rd.why });
      solve(r);
    } else {
      setMarks(m => ({ ...m, [i]: "wrong" }));
      setFb({ kind: "bad", html: "<strong>Not quite.</strong> " + (res === "error" ? "Read the error in the serial pane. " : "Compare what was printed with the goal. ") + (rd.hints && rd.hints[i] ? rd.hints[i] : "Try another option.") });
    }
  }

  return <>
    <RoundPills label={act.roundLabel} count={data.length} cur={r} solved={solved} onPick={load} />
    <div className="split">
      <CodeBox lines={prog(expr || "???")} cur={P.cur} />
      <div className="side">
        <Panel title="Goal"><p dangerouslySetInnerHTML={{ __html: rd.goal }} /></Panel>
        <Board ref={P.board} />
        <Panel title="Variables"><TypedVars {...P.vars} /></Panel>
        <Panel title="Serial"><Serial lines={P.serial.lines} /></Panel>
      </div>
    </div>
    <Answer label="Replace ??? with" done={right}>
      {/* Once the right one is found the others lock; wrong ones can still be run again until then */}
      <OptionRow key={r} opts={rd.opts} marks={marks} disabled={i => right && i !== rd.a} onPick={choose} />
    </Answer>
    <NextButton show={!last} label={act.nextLabel} onClick={() => load(r + 1)} />
    <Feedback fb={fb} />
  </>;
}

/* ---------- Input lab: run a program that uses input(), type answers, hit every target ---------- */
// The switch swaps in a version of the program without the conversion, so you can see what breaks.
export function InputLab({ act, data, onDone, visible }) {
  const P = useProgram();
  const { r, setR, solved, solve, last } = useRounds(data.length, onDone);
  const met = useRef(data.map(rd => rd.targets.map(() => false)));
  const [, repaint] = useState(0);
  const [off, setOff] = useState(false);
  const [asking, setAsking] = useState(null); // { prompt } while input() waits for an answer
  const [answer, setAnswer] = useState("");
  const [fb, setFb] = useState(null);
  const pending = useRef(null), answerEl = useRef(null);
  const rd = data[r];
  const lines = MB_HEAD.concat(off ? rd.off : rd.lines);
  const id = act.id;

  useEffect(() => { if (asking && answerEl.current) answerEl.current.focus(); }, [asking]);

  // Stopping also cancels a waiting input(), so the old run ends instead of hanging
  function stop() {
    P.R.stop();
    if (pending.current) { pending.current.rej(CANCEL); pending.current = null; }
    setAsking(null);
  }
  function load(k) { stop(); P.reset(); setR(k); setOff(false); setFb(null); }
  useOnHide(visible, () => { if (pending.current) load(r); });

  function reply(e) {
    e.preventDefault();
    const p = pending.current;
    if (!p) return;
    pending.current = null;
    P.serial.write(asking.prompt + answer);
    setAsking(null);
    p.res(answer);
  }

  async function run() {
    stop(); P.reset(); setFb(null);
    const s = P.R.start(), o = { shown: null, printed: [], error: null, typed: "", off };
    const env = P.env({
      pace: 220,
      serial: t => { o.printed.push(t); P.serial.write(t); },
      onScroll: t => { o.shown = t; }, onError: e => { o.error = e.type; },
      input: prompt => new Promise((res, rej) => {
        setAnswer(""); setAsking({ prompt });
        pending.current = { res: v => { o.typed = v; res(v); }, rej };
      })
    });
    const res = await execute(lines, env, s);
    if (res === "stopped") return;
    o.out = o.printed.length ? o.printed[o.printed.length - 1] : o.shown;
    const m = met.current[r];
    const hits = rd.targets.map((t, i) => (!m[i] && t[1](o) ? i : -1)).filter(i => i > -1);
    hits.forEach(i => (m[i] = true));
    repaint(x => x + 1);
    const explain = rd.explain ? rd.explain(o) : "";
    if (hits.length) setFb({ kind: "ok", html: "<strong>Target hit:</strong> " + hits.map(i => esc(rd.targets[i][0])).join(", ") + ". " + explain });
    else setFb({ kind: "info", html: explain || "That ran, but it didn't hit a new target. Try a different answer." });
    if (m.every(Boolean)) solve(r);
  }

  // While input() waits, its prompt sits at the end of the serial pane with the answer box under it
  const shown = asking ? [...P.serial.lines, { text: asking.prompt }] : P.serial.lines;
  return <>
    <RoundPills label={act.roundLabel} count={data.length} cur={r} solved={solved} onPick={load} />
    <div className="split">
      <div className="side">
        <CodeBox lines={lines} cur={P.cur} conds={P.conds} />
        {/* No question to answer first: you answer input() while it runs, so no step number */}
        <RunBar step={null} status={asking ? "waiting for input()" : null}>
          <button className="btn primary" type="button" onClick={run}>▶ Run</button>
          <label className="toggle-row" htmlFor={`${id}-toggle`}>
            <input type="checkbox" id={`${id}-toggle`} checked={off} onChange={e => { stop(); P.setConds({}); P.setCur(0); setOff(e.target.checked); setFb(null); }} />
            <span dangerouslySetInnerHTML={{ __html: rd.toggle }} />
          </label>
        </RunBar>
      </div>
      <div className="side">
        <Board ref={P.board} />
        <Panel title="Serial">
          <Serial lines={shown} />
          {asking && (
            <form className="ask ask-inline" onSubmit={reply}>
              <label className="sr-only" htmlFor={`${id}-answer`}>Your answer</label>
              <input type="text" id={`${id}-answer`} ref={answerEl} autoComplete="off" placeholder="type here" value={answer} onChange={e => setAnswer(e.target.value)} />
              <button className="btn small primary" type="submit">Enter</button>
            </form>
          )}
        </Panel>
        <Panel title="Variables"><TypedVars {...P.vars} /></Panel>
        <Panel title="Targets"><Goals labels={rd.targets.map(t => t[0])} met={met.current[r]} /></Panel>
      </div>
    </div>
    {/* InputLab rounds had no Next button; the footer has one now like every other activity */}
    <NextButton show={!last} label={act.nextLabel} onClick={() => load(r + 1)} />
    <Feedback fb={fb} />
  </>;
}

/* ---------- String explorer: type text, pick a function, see the result and the Python ---------- */
const FNS = [["len", "len(text)"], ["upper", "text.upper()"], ["lower", "text.lower()"], ["replace", "text.replace(old, new)"]];
const quote = s => '"' + s.replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '"';

export function StringExplorer({ act, data, onDone }) {
  const [st, setSt] = useState({ text: "Hello, World!", fn: "len", old: "World", nw: "micro:bit" });
  const [met, setMet] = useState(() => data.map(() => false));
  const [fb, setFb] = useState(null);
  const { text, fn, old, nw } = st;
  let call, result;
  if (fn === "len") { call = "len(text)"; result = String([...text].length); }
  else if (fn === "upper") { call = "text.upper()"; result = text.toUpperCase(); }
  else if (fn === "lower") { call = "text.lower()"; result = text.toLowerCase(); }
  else { call = `text.replace(${quote(old)}, ${quote(nw)})`; result = old === "" ? nw + [...text].join(nw) + nw : text.split(old).join(nw); }

  // Credit every target the current state meets, so overlapping targets don't hide each other.
  // (Like the original, the starting state already meets the first target.)
  useEffect(() => {
    const s = { ...st, result };
    const hits = data.map((t, i) => (!met[i] && t[1](s) ? i : -1)).filter(i => i > -1);
    if (!hits.length) return;
    const next = met.map((m, i) => m || hits.includes(i));
    setMet(next);
    setFb({ kind: "ok", html: hits.map(i => `<strong>Target hit:</strong> ${esc(data[i][0])}. ${esc(data[i][2])}`).join("<br>") });
    if (next.every(Boolean)) onDone();
  }, [st]);

  const field = (name, label, small) => (
    <label htmlFor={`${act.id}-${name}`}>{label}
      <input type="text" id={`${act.id}-${name}`} autoComplete="off" value={st[name]} onChange={e => { const v = e.target.value; setSt(x => ({ ...x, [name]: v })); }} />
    </label>
  );
  return <>
    <div className="explorer">
      {field("text", "text")}
      <label htmlFor={`${act.id}-fn`}>function
        <select id={`${act.id}-fn`} value={fn} onChange={e => { const v = e.target.value; setSt(x => ({ ...x, fn: v })); }}>
          {FNS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </label>
      {fn === "replace" && <span className="explorer small">{field("old", "old")}{field("nw", "new")}</span>}
    </div>
    <div className="split">
      <div className="side">
        <CodeBox lines={MB_HEAD.concat([`text = ${quote(text)}`, `print(${call})`])} />
        <Panel title="Result"><p className="result" aria-live="polite">{result}</p></Panel>
      </div>
      <Panel title="Targets"><Goals labels={data.map(t => t[0])} met={met} /></Panel>
    </div>
    <Feedback fb={fb} />
  </>;
}

/* ---------- Count the characters: type the length, then see every character in its own box ---------- */
export function LenCounter({ act, data, onDone }) {
  const { r, setR, solved, solve, last } = useRounds(data.length, onDone);
  const [guess, setGuess] = useState("");
  const [checked, setChecked] = useState(false);
  const [fb, setFb] = useState(null);
  // Only a right answer locks it in: after a wrong one you can still try again
  const right = checked && !!fb && fb.kind === "ok";
  const input = useRef(null);
  const it = data[r], chars = [...it.s];

  function load(k) { setR(k); setGuess(""); setChecked(false); setFb(null); }
  function check() {
    if (guess === "") { setFb({ kind: "bad", html: "Type the number of characters first." }); input.current.focus(); return; }
    const right = +guess === chars.length;
    setChecked(true);
    setFb({ kind: right ? "ok" : "bad", html: (right ? `<strong>Correct: ${chars.length}.</strong> ` : `<strong>It's ${chars.length}.</strong> You said ${esc(guess)}. `) + it.why });
    if (right) solve(r);
  }

  const gid = act.id + "-guess";
  return <>
    <RoundPills label={act.roundLabel} count={data.length} cur={r} solved={solved} onPick={load} />
    <div className="split">
      <div className="side">
        <CodeBox lines={[`text = "${it.s}"`, "print(len(text))"]} />
      </div>
      <Panel title="Every character">
        <div className="charboxes">
          {!checked ? <span className="empty">The characters appear here after you check.</span>
            : !chars.length ? <span className="empty">"" is an empty string: no characters at all.</span>
            : chars.map((ch, i) => <span key={i} className={cx("charbox", ch === " " && "space")}><b>{ch === " " ? "␣" : ch}</b><i>{i + 1}</i></span>)}
        </div>
      </Panel>
    </div>
    <Answer done={right}>
      <label htmlFor={gid} className="answer-q">len(text) is</label>
      <input type="number" id={gid} ref={input} min="0" max="50" placeholder="?" value={guess} disabled={right}
        onChange={e => setGuess(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !right) check(); }} />
      {!right && <button className="btn primary" type="button" onClick={check}>Check</button>}
    </Answer>
    <NextButton show={!last} label={act.nextLabel} onClick={() => load(r + 1)} />
    <Feedback fb={fb} />
  </>;
}

/* ---------- Boxes and indexes: click the box each question asks for ---------- */
export function IndexClicker({ act, data, onDone }) {
  const { r, setR, solved, solve, last } = useRounds(data.length, onDone);
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState(null);
  const [fb, setFb] = useState(null);
  const rd = data[r];
  const finished = step >= rd.prompts.length;

  function load(k) { setR(k); setStep(0); setPicked(null); setFb(null); }
  function pick(i) {
    if (finished) return;
    const p = rd.prompts[step];
    if (i !== p.i) { setFb({ kind: "bad", html: `<strong>That's index ${i}.</strong> ${esc(p.hint || "Remember: the first box is index 0.")}` }); return; }
    setStep(step + 1);
    setPicked(x => ({ i, key: (x ? x.key : 0) + 1 }));
    setFb({ kind: "ok", html: `<strong>Yes: <code>${esc(rd.name)}[${i}]</code> is <code>${esc(pyRepr(rd.items[i]))}</code>.</strong> ${esc(p.why || "")}` });
    if (step + 1 === rd.prompts.length) solve(r);
  }

  return <>
    <RoundPills label={act.roundLabel} count={data.length} cur={r} solved={solved} onPick={load} />
    <div className="split">
      <div className="side">
        <CodeBox lines={[`${rd.name} = ${pyStr(rd.items)}`]} />
        <Panel title="The list"><ListBoxes items={rd.items} highlight={picked && picked.i} hlKey={picked && picked.key} onClick={pick} /></Panel>
      </div>
      <Panel title="Questions"><Goals labels={rd.prompts.map(p => p.q)} met={rd.prompts.map((_, i) => i < step)} /></Panel>
    </div>
    {/* You answer by clicking a box in the list, so the strip only asks the question */}
    <Answer label={<span aria-live="polite">{finished ? "All done for this list." : rd.prompts[step].q}</span>} step={Math.min(step + 1, rd.prompts.length)} done={finished} />
    <NextButton show={!last} label={act.nextLabel} onClick={() => load(r + 1)} />
    <Feedback fb={fb} />
  </>;
}

/* ---------- List playground: change the list with its methods, including the errors ---------- */
// The list methods behave like Python's, errors and all (same messages as the interpreter).
class ListErr { constructor(type, msg) { this.type = type; this.msg = msg; } }
const LIST = {
  append: (l, v) => { l.push(v); },
  insert: (l, i, v) => { const n = l.length; if (i < 0) i = Math.max(0, n + i); if (i > n) i = n; l.splice(i, 0, v); },
  remove: (l, v) => { const k = l.indexOf(v); if (k < 0) throw new ListErr("ValueError", "list.remove(x): x not in list"); l.splice(k, 1); },
  pop: (l, i) => {
    if (!l.length) throw new ListErr("IndexError", "pop from empty list");
    const n = l.length, k = i === undefined ? n - 1 : i < 0 ? n + i : i;
    if (k < 0 || k >= n) throw new ListErr("IndexError", "pop index out of range");
    return l.splice(k, 1)[0];
  },
  index: (l, i) => { const n = l.length, k = i < 0 ? n + i : i; if (k < 0 || k >= n) throw new ListErr("IndexError", "list assignment index out of range"); return k; }
};
const wholeErr = () => new ListErr("TypeError", "the index must be a whole number");

export function ListPlayground({ act, data: cfg, onDone }) {
  const list = useRef(cfg.start.slice());
  const [shown, setShown] = useState({ items: list.current.slice(), hl: undefined, key: 0 });
  const [met, setMet] = useState(() => cfg.targets.map(() => false));
  const [value, setValue] = useState("bird");
  const [index, setIndex] = useState("0");
  const [fb, setFb] = useState(null);
  const log = useSerial();
  const N = cfg.name;

  function apply(action) {
    const v = value, i = parseInt(index, 10), I = Number.isNaN(i) ? index : i;
    const l = list.current;
    const st = { action, arg: v, idx: i, err: null, list: l };
    let line, result, hl;
    try {
      if (action === "append") { line = `${N}.append(${strRepr(v)})`; LIST.append(l, v); hl = l.length - 1; }
      else if (action === "insert") { line = `${N}.insert(${I}, ${strRepr(v)})`; if (Number.isNaN(i)) throw wholeErr(); const before = l.length; LIST.insert(l, i, v); hl = i < 0 ? Math.max(0, before + i) : Math.min(i, before); }
      else if (action === "remove") { line = `${N}.remove(${strRepr(v)})`; LIST.remove(l, v); }
      else if (action === "pop") { line = `${N}.pop()`; result = LIST.pop(l); }
      else if (action === "popi") { line = `${N}.pop(${I})`; if (Number.isNaN(i)) throw wholeErr(); result = LIST.pop(l, i); }
      else if (action === "set") { line = `${N}[${I}] = ${strRepr(v)}`; if (Number.isNaN(i)) throw wholeErr(); const k = LIST.index(l, i); l[k] = v; hl = k; }
      else if (action === "reset") { list.current = cfg.start.slice(); st.list = list.current; line = `${N} = ${pyStr(list.current)}`; }
    } catch (e) {
      if (!(e instanceof ListErr)) throw e;
      st.err = e.type;
      log.write(">>> " + line);
      log.writeErr(`${e.type}: ${e.msg}`);
    }
    if (!st.err) { log.write(">>> " + line); if (result !== undefined) log.write(pyRepr(result)); }
    setShown(x => ({ items: list.current.slice(), hl, key: x.key + 1 }));
    // Credit every target this action meets, so overlapping targets don't hide each other.
    const hits = cfg.targets.map((t, k) => (!met[k] && t[1](st) ? k : -1)).filter(k => k > -1);
    if (hits.length) {
      const next = met.map((m, k) => m || hits.includes(k));
      setMet(next);
      setFb({ kind: "ok", html: hits.map(k => `<strong>Target hit:</strong> ${esc(cfg.targets[k][0])}. ${esc(cfg.targets[k][2])}`).join("<br>") });
      if (next.every(Boolean)) onDone();
    } else if (st.err) setFb({ kind: "bad", html: `<strong>${esc(st.err)}.</strong> The list didn't change. ${st.err === "IndexError" ? "There's no box with that index." : st.err === "ValueError" ? "remove() can only take out something that's in the list." : ""}` });
    else setFb(null);
  }

  const btn = (action, label, small) => <button className={cx("btn", small && "small")} type="button" onClick={() => apply(action)}>{label}</button>;
  return <>
    <div className="play-row">
      <label htmlFor={`${act.id}-value`}>value<input type="text" id={`${act.id}-value`} autoComplete="off" value={value} onChange={e => setValue(e.target.value)} /></label>
      <label htmlFor={`${act.id}-index`}>index<input type="number" id={`${act.id}-index`} value={index} onChange={e => setIndex(e.target.value)} /></label>
      <div className="play-btns">
        {btn("append", "append(value)")}
        {btn("insert", "insert(index, value)")}
        {btn("remove", "remove(value)")}
        {btn("pop", "pop()")}
        {btn("popi", "pop(index)")}
        {btn("set", `${N}[index] = value`)}
        {btn("reset", "Reset", true)}
      </div>
    </div>
    <div className="split">
      <div className="side">
        <Panel title="The list"><ListBoxes items={shown.items} highlight={shown.hl} hlKey={shown.key} /></Panel>
        <CodeBox lines={[`${N} = ${pyStr(shown.items)}`]} />
        <Panel title="Python shell"><Serial lines={log.lines} /></Panel>
      </div>
      <Panel title="Targets"><Goals labels={cfg.targets.map(t => t[0])} met={met} /></Panel>
    </div>
    <Feedback fb={fb} />
  </>;
}

/* ---------- Temperature logger: the slides' program, driven by a temperature slider ---------- */
export function Logger({ act, data: cfg, onDone, visible }) {
  const P = useProgram();
  const lines = MB_HEAD.concat(cfg.lines);
  const [temp, setTemp] = useState(21);
  const sensors = useRef({ temp: 21 }); // the running program reads temperature() from here
  const [boxes, setBoxes] = useState({ items: [], hl: undefined, key: 0 });
  const [met, setMet] = useState(() => cfg.targets.map(() => false));
  const [running, setRunning] = useState(false);
  const [fb, setFb] = useState(null);

  function stop() { P.R.stop(); P.busy.current = false; setRunning(false); P.setCur(0); }
  useOnHide(visible, () => { if (P.busy.current) stop(); });

  async function run() {
    stop(); P.serial.clear(); P.setConds({}); setBoxes(b => ({ items: [], hl: undefined, key: b.key + 1 })); setFb(null);
    const s = P.R.start();
    P.busy.current = true; setRunning(true);
    let lastList = [];
    const env = P.env({
      sensors: sensors.current, pace: 160, loopPace: 120,
      onVars: (vars, changed) => {
        const l = vars[cfg.listName];
        if (!Array.isArray(l)) return;
        lastList = l;
        setBoxes(b => ({ items: l.slice(), hl: changed === cfg.listName ? l.length - 1 : undefined, key: b.key + 1 }));
      }
    });
    const res = await execute(lines, env, s);
    if (res === "stopped") return;
    P.busy.current = false; setRunning(false);
    if (res !== "ok") return;
    const o = { done: true, count: lastList.length, list: lastList.slice() };
    const hits = cfg.targets.map((t, i) => (!met[i] && t[1](o) ? i : -1)).filter(i => i > -1);
    const next = met.map((m, i) => m || hits.includes(i));
    setMet(next);
    setFb({ kind: hits.length ? "ok" : "info", html: (hits.length ? "<strong>Target hit:</strong> " + hits.map(i => esc(cfg.targets[i][0])).join(", ") + ". " : "")
      + `The loop stopped once the temperature reached 25, after ${plural(o.count, "reading")}. ${o.count ? "Then the for loop printed each one with its position." : "The while condition was False straight away, so nothing was added."}` });
    if (next.every(Boolean)) onDone();
  }

  const tid = act.id + "-temp";
  return <>
    <div className="temp-row">
      <label htmlFor={tid}><strong>temperature()</strong></label>
      <input type="range" id={tid} min="10" max="35" value={temp} onChange={e => { const v = +e.target.value; sensors.current.temp = v; setTemp(v); }} />
      <output htmlFor={tid}>{temp} °C</output>
    </div>
    <div className="split">
      <div className="side">
        <CodeBox lines={lines} cur={P.cur} conds={P.conds} />
        {/* Only the button that can be used shows: Run while stopped, Stop while running */}
        <RunBar step={null} status={running ? "running…" : null}>
          {running
            ? <button className="btn" type="button" onClick={stop}>■ Stop</button>
            : <button className="btn primary" type="button" onClick={run}>▶ Run</button>}
        </RunBar>
      </div>
      <div className="side">
        <Panel title={cfg.listName}><ListBoxes items={boxes.items} highlight={boxes.hl} hlKey={boxes.key} /></Panel>
        <Board ref={P.board} />
        <Panel title="Serial"><Serial lines={P.serial.lines} /></Panel>
        <Panel title="Targets"><Goals labels={cfg.targets.map(t => t[0])} met={met} /></Panel>
      </div>
    </div>
    <Feedback fb={fb} />
  </>;
}

/* ---------- files: the micro:bit storage panel ---------- */
const FILE_HEAD = ["from microbit import *", "from os import *", ""];
// The files on the micro:bit before a round runs: main.py (this program) plus any the round starts with
const fsFor = (rd, lines) => ({ "main.py": lines.join("\n"), ...JSON.parse(JSON.stringify(rd.files || {})) });

// One card per file. ↵ marks each newline. A card flashes when its contents change (prev is null on a fresh load).
function Storage({ fs, prev, ver }) {
  const names = Object.keys(fs);
  if (!names.length) return <div className="storage"><span className="empty">No files</span></div>;
  return (
    <div className="storage">
      {names.map(n => {
        const changed = !!prev && prev[n] !== fs[n];
        const body = n === "main.py" ? <span className="empty">(this program)</span>
          : fs[n] === "" ? <span className="empty">(empty)</span>
          : fs[n].split("\n").map((part, i, all) => <span key={i}>{part}{i < all.length - 1 && <><span className="nl" title="newline: \n">↵</span>{"\n"}</>}</span>);
        return (
          <div key={changed ? `${n}-${ver}` : n} className={cx("fcard", changed && "changed")}>
            <div className="fname"><span aria-hidden="true">📄</span> {n}</div>
            <pre className="fbody">{body}</pre>
          </div>
        );
      })}
    </div>
  );
}
function useStorage(init) {
  const [store, setStore] = useState(() => ({ fs: init(), prev: null, ver: 0 }));
  return {
    store,
    fresh: fs => setStore(s => ({ fs, prev: null, ver: s.ver + 1 })),
    update: fs => setStore(s => ({ fs: { ...fs }, prev: s.fs, ver: s.ver + 1 }))
  };
}

/* ---------- Predict the file: pick what's printed, then run it and watch the files ---------- */
export function FilePredict({ act, data, onDone, visible }) {
  const P = useProgram();
  const S = useStorage(() => fsFor(data[0], FILE_HEAD.concat(data[0].lines)));
  const { r, setR, solved, solve, last } = useRounds(data.length, onDone);
  const [marks, setMarks] = useState(null); // null: not answered; {}: running; then { index: "right" | "wrong" }
  const [fb, setFb] = useState(null);
  const rd = data[r];
  const lines = FILE_HEAD.concat(rd.lines);

  function load(k) { P.reset(); setR(k); S.fresh(fsFor(data[k], FILE_HEAD.concat(data[k].lines))); setMarks(null); setFb(null); }
  useOnHide(visible, () => { if (P.busy.current) load(r); });

  async function choose(i) {
    if (P.busy.current) return;
    P.busy.current = true;
    setMarks({});
    const s = P.R.start();
    P.serial.clear(); P.setConds({}); S.fresh(fsFor(rd, lines));
    setFb({ kind: "info", html: "Running… watch the micro:bit storage panel." });
    const res = await execute(lines, P.env({ fs: fsFor(rd, lines), pace: 280, onFiles: fs => S.update(fs) }), s);
    P.busy.current = false;
    if (res === "stopped") return;
    const right = i === rd.a;
    setMarks(right ? { [i]: "right" } : { [rd.a]: "right", [i]: "wrong" });
    setFb({ kind: right ? "ok" : "bad", html: (right ? "<strong>Correct.</strong> " : "<strong>Not quite: the right answer is now highlighted.</strong> ") + rd.why });
    solve(r);
  }

  return <>
    <RoundPills label={act.roundLabel} count={data.length} cur={r} solved={solved} onPick={load} />
    <div className="split">
      <CodeBox lines={lines} cur={P.cur} conds={P.conds} />
      <div className="side">
        <Board ref={P.board} />
        <Panel title="micro:bit storage"><Storage {...S.store} /></Panel>
        <Panel title="Serial"><Serial lines={P.serial.lines} /></Panel>
      </div>
    </div>
    <Answer label={rd.q || "What is printed in the serial pane?"} done={marks !== null}>
      <OptionRow opts={rd.opts} marks={marks || {}} disabled={marks !== null} onPick={choose} className="optrow multi-opts" />
    </Answer>
    <NextButton show={!last} label={act.nextLabel} onClick={() => load(r + 1)} />
    <Feedback fb={fb} />
  </>;
}

/* ---------- Choose the mode: pick "r" or "w" for each open(), then run it ---------- */
const MODES = ['"r"', '"w"'];
// Lines with {{r}} / {{w}} blanks, split into text and blanks numbered in order
function parseBlanks(lines) {
  let b = 0;
  return lines.map(ln => ln.split(/(\{\{\w\}\})/).filter(p => p !== "").map(p => {
    const m = p.match(/^\{\{(\w)\}\}$/);
    return m ? { b: b++, answer: `"${m[1]}"` } : p;
  }));
}

export function ModePicker({ act, data, onDone, visible }) {
  const R = useRunner();
  const serial = useSerial();
  const S = useStorage(() => fsFor(data[0], FILE_HEAD.concat(data[0].lines.map(l => l.replace(/\{\{\w\}\}/g, '"?"')))));
  const { r, setR, solved, solve, last } = useRounds(data.length, onDone);
  const [passed, setPassed] = useState(false);
  const [picks, setPicks] = useState({});
  const [marks, setMarks] = useState({});
  const [cur, setCur] = useState(0);
  const [fb, setFb] = useState(null);
  const [loadKey, setLoadKey] = useState(0);
  const rd = data[r];
  const shownLines = FILE_HEAD.concat(rd.lines);
  const parsed = useMemo(() => parseBlanks(shownLines), [r]);
  const blanks = parsed.flat().filter(p => typeof p !== "string");
  const build = choices => { let k = 0; return FILE_HEAD.concat(rd.lines.map(l => l.replace(/\{\{(\w)\}\}/g, () => choices[k++] || '"?"'))); };
  // Lines with a dropdown get no tooltip or focus stop of their own (the dropdowns are focusable already)
  const lineProps = useCodeLines(shownLines, false, { skip: i => /\{\{/.test(shownLines[i]) });

  function load(k) {
    R.stop(); setR(k); setLoadKey(x => x + 1);
    setPicks({}); setMarks({}); setPassed(false); setCur(0); serial.clear(); setFb(null);
    S.fresh(fsFor(data[k], FILE_HEAD.concat(data[k].lines)));
  }
  useOnHide(visible, () => { R.stop(); setCur(0); });

  async function check() {
    if (blanks.some(b => !picks[b.b])) { setFb({ kind: "bad", html: "Choose a mode for every open() first." }); return; }
    R.stop();
    const choices = blanks.map(b => picks[b.b]), lines = build(choices), s = R.start();
    let right = 0;
    const m = {};
    blanks.forEach(b => { const ok = picks[b.b] === b.answer; m[b.b] = ok ? "right" : "wrong"; if (ok) right++; });
    setMarks(m);
    serial.clear(); S.fresh(fsFor(rd, lines));
    // No board on this one: display calls do nothing
    const env = { board: { scroll: async () => {}, show() {}, showChar() {}, clear() {} }, speaker: { play() {} }, sensors: {}, fs: fsFor(rd, lines),
      serial: serial.write, serialErr: serial.writeErr, mark: setCur, cond() {}, pace: 220, onFiles: fs => S.update(fs) };
    const res = await execute(lines, env, s);
    if (res === "stopped") return;
    if (right === blanks.length) {
      setFb({ kind: "ok", html: "<strong>That meets the goal.</strong> " + rd.why });
      setPassed(true); solve(r);
    } else setFb({ kind: "bad", html: `<strong>${right} of ${blanks.length} modes right.</strong> The program ran with your choices: look at the serial pane and the storage panel to see what went wrong. "r" reads a file that already exists; "w" creates it, or wipes it if it's already there.` });
  }

  return <>
    <RoundPills label={act.roundLabel} count={data.length} cur={r} solved={solved} onPick={load} />
    {/* The modes are chosen in the code itself, so the strip holds the goal; Check & run sits under the code */}
    <Answer label="Goal:" done={passed}><span dangerouslySetInnerHTML={{ __html: rd.goal }} /></Answer>
    <div className="split">
      <div className="side">
        <CodeBox>
          <ol className="code" aria-label={CODE_HINT}>
            {parsed.map((parts, i) => (
              <li key={`${loadKey}-${i}`} className={cx(cur === i + 1 && "cur")} {...lineProps(i)}>
                <span className="ln">{i + 1}</span>
                <code>
                  {!parts.length ? " " : parts.map((p, j) => (typeof p === "string"
                    ? <span key={j} dangerouslySetInnerHTML={{ __html: hl(p) }} />
                    : <select key={j} className={cx("ps-blank", marks[p.b])} aria-label={`Mode on line ${i + 1}`} value={picks[p.b] || ""}
                        onChange={e => { const v = e.target.value; setPicks(x => ({ ...x, [p.b]: v })); setMarks(x => ({ ...x, [p.b]: "" })); }}>
                        <option value="">mode</option>
                        {MODES.map(c => <option key={c}>{c}</option>)}
                      </select>))}
                </code>
              </li>
            ))}
          </ol>
        </CodeBox>
        <RunBar>
          <button className="btn primary" type="button" onClick={check}>▶ Check &amp; run</button>
        </RunBar>
      </div>
      <div className="side">
        <Panel title="micro:bit storage"><Storage {...S.store} /></Panel>
        <Panel title="Serial"><Serial lines={serial.lines} /></Panel>
      </div>
    </div>
    <NextButton show={!last} label={act.nextLabel} onClick={() => load(r + 1)} />
    <Feedback fb={fb} />
  </>;
}
