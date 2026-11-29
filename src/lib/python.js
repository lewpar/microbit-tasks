/* A small Python interpreter: enough for if / elif / else, while and for loops, comparisons,
   input(), functions, lists, text methods, files and the micro:bit calls used in these lessons.
   It reports real Python error types. */
import { IMAGES, CANCEL } from "./microbit.js";

export const MB_HEAD = ["from microbit import *", ""];
const BREAK = Symbol("break");
// Thrown by return and caught by the function call, carrying the value back
class Return { constructor(v) { this.v = v; } }
export class PyErr { constructor(type, msg, line) { this.type = type; this.msg = msg; this.line = line; } }
const syntaxErr = line => new PyErr("SyntaxError", "invalid syntax", line);

function tokenize(s, line) {
  const t = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === " " || c === "\t") { i++; continue; }
    if (c === "#") break;
    if (/\d/.test(c)) {
      let j = i; while (j < s.length && /[\d.]/.test(s[j])) j++;
      const txt = s.slice(i, j);
      if ((txt.match(/\./g) || []).length > 1) throw syntaxErr(line);
      // 3.0 is a float even though it's a whole number, so remember the decimal point
      t.push({ k: "num", v: parseFloat(txt), float: txt.includes(".") }); i = j; continue;
    }
    if (c === '"' || c === "'") {
      let j = i + 1, v = "";
      const ESC = { n: "\n", t: "\t", "\\": "\\", "'": "'", '"': '"' };
      while (j < s.length && s[j] !== c) { if (s[j] === "\\" && j + 1 < s.length) { v += ESC[s[j + 1]] !== undefined ? ESC[s[j + 1]] : "\\" + s[j + 1]; j += 2; } else v += s[j++]; }
      if (j >= s.length) throw syntaxErr(line);
      t.push({ k: "str", v }); i = j + 1; continue;
    }
    if (/[A-Za-z_]/.test(c)) { let j = i; while (j < s.length && /\w/.test(s[j])) j++; t.push({ k: "name", v: s.slice(i, j) }); i = j; continue; }
    const two = s.slice(i, i + 2);
    if (["==", "!=", ">=", "<=", "//"].includes(two)) { t.push({ k: "op", v: two }); i += 2; continue; }
    if ("+-*/%<>(),.=:[]".includes(c)) { t.push({ k: "op", v: c }); i++; continue; }
    throw syntaxErr(line);
  }
  return t;
}
function parseExpr(src, line) {
  const tokens = tokenize(src, line);
  let i = 0;
  const fail = () => { throw syntaxErr(line); };
  const isOp = v => tokens[i] && tokens[i].k === "op" && tokens[i].v === v;
  const isKw = (v, k = i) => tokens[k] && tokens[k].k === "name" && tokens[k].v === v;
  const or = () => { let a = and(); while (isKw("or")) { i++; a = { t: "or", a, b: and() }; } return a; };
  const and = () => { let a = not(); while (isKw("and")) { i++; a = { t: "and", a, b: not() }; } return a; };
  const not = () => { if (isKw("not")) { i++; return { t: "not", a: not() }; } return cmp(); };
  const cmp = () => {
    const a = add(), t = tokens[i];
    if (t && t.k === "op" && ["==", "!=", "<", ">", "<=", ">="].includes(t.v)) { i++; return { t: "cmp", op: t.v, a, b: add() }; }
    if (isKw("in")) { i++; return { t: "in", a, b: add() }; }
    if (isKw("not") && isKw("in", i + 1)) { i += 2; return { t: "not", a: { t: "in", a, b: add() } }; }
    return a;
  };
  const add = () => { let a = mul(); while (isOp("+") || isOp("-")) { const op = tokens[i++].v; a = { t: "bin", op, a, b: mul() }; } return a; };
  const mul = () => { let a = unary(); while (isOp("*") || isOp("/") || isOp("//") || isOp("%")) { const op = tokens[i++].v; a = { t: "bin", op, a, b: unary() }; } return a; };
  const unary = () => { if (isOp("-")) { i++; return { t: "neg", a: unary() }; } return post(); };
  const post = () => {
    let a = atom();
    for (;;) {
      if (isOp(".")) { i++; const n = tokens[i++]; if (!n || n.k !== "name") fail(); a = { t: "attr", obj: a, name: n.v }; }
      else if (isOp("[")) { i++; const idx = or(); if (!isOp("]")) fail(); i++; a = { t: "index", obj: a, idx }; }
      else if (isOp("(")) {
        i++;
        const args = [];
        if (!isOp(")")) { for (;;) { args.push(or()); if (isOp(",")) { i++; continue; } break; } }
        if (!isOp(")")) fail();
        i++;
        a = { t: "call", fn: a, args };
      } else return a;
    }
  };
  const atom = () => {
    const t = tokens[i++];
    if (!t) fail();
    if (t.k === "num") return { t: "num", v: t.v, float: t.float };
    if (t.k === "str") return { t: "str", v: t.v };
    if (t.k === "name") { if (["and", "or", "not", "in", "if", "elif", "else", "while", "def", "return", "import", "from", "with"].includes(t.v)) fail(); return { t: "name", v: t.v }; }
    if (t.k === "op" && t.v === "(") { const e = or(); if (!isOp(")")) fail(); i++; return e; }
    if (t.k === "op" && t.v === "[") {
      const items = [];
      // A comma straight before ] is allowed, like Python: [1, 2,]
      if (!isOp("]")) { for (;;) { items.push(or()); if (isOp(",")) { i++; if (isOp("]")) break; continue; } break; } }
      if (!isOp("]")) fail();
      i++;
      return { t: "list", items };
    }
    fail();
  };
  const e = or();
  if (i < tokens.length) fail();
  return e;
}
function parseStmt(text, line) {
  const t = text.replace(/\s+#[^"']*$/, "");
  const ex = s => parseExpr(s, line);
  let m;
  if ((m = t.match(/^from\s+([A-Za-z_]\w*)\s+import\s+(.+)$/))) return { kind: "import", mod: m[1], names: m[2].split(",").map(x => x.trim()) };
  if ((m = t.match(/^import\s+([A-Za-z_]\w*)$/))) return { kind: "import", mod: m[1], whole: true };
  if (/^(from|import)\b/.test(t)) throw syntaxErr(line);
  if ((m = t.match(/^with\s+(.+?)\s+as\s+([A-Za-z_]\w*)\s*:$/))) return { kind: "with", expr: ex(m[1]), name: m[2] };
  if ((m = t.match(/^while\s+(.+):$/))) return { kind: "while", cond: ex(m[1]) };
  if ((m = t.match(/^if\s+(.+):$/))) return { kind: "if", cond: ex(m[1]) };
  if ((m = t.match(/^elif\s+(.+):$/))) return { kind: "elif", cond: ex(m[1]) };
  if (/^else\s*:$/.test(t)) return { kind: "else" };
  if ((m = t.match(/^for\s+([A-Za-z_]\w*)\s+in\s+(.+):$/))) return { kind: "for", name: m[1], iter: ex(m[2]) };
  if ((m = t.match(/^def\s+([A-Za-z_]\w*)\s*\(\s*([A-Za-z_]\w*(?:\s*,\s*[A-Za-z_]\w*)*)?\s*\)\s*:$/))) {
    const params = m[2] ? m[2].split(",").map(x => x.trim()) : [];
    if (new Set(params).size !== params.length) throw syntaxErr(line);
    return { kind: "def", name: m[1], params };
  }
  if ((m = t.match(/^return(?:\s+(.+))?$/))) return { kind: "return", value: m[1] ? ex(m[1]) : null };
  if (/^(if|elif|else|while|for|with|def|return)\b/.test(t)) throw syntaxErr(line);
  if (t === "break") return { kind: "break" };
  // ... on its own does nothing, like pass (examples use it for lines not shown)
  if (t === "pass" || t === "...") return { kind: "pass" };
  if (/^(\d[\d.]*|"[^"]*"|'[^']*'|True|False|None)\s*=(?!=)/.test(t)) throw new PyErr("SyntaxError", "can't assign to literal", line);
  if ((m = t.match(/^([A-Za-z_]\w*)\s*\[(.+)\]\s*=(?!=)\s*(.+)$/))) return { kind: "setitem", name: m[1], idx: ex(m[2]), value: ex(m[3]) };
  if ((m = t.match(/^([A-Za-z_]\w*)\s*([+\-*/])=\s*(.+)$/))) return { kind: "assign", name: m[1], value: { t: "bin", op: m[2], a: { t: "name", v: m[1] }, b: ex(m[3]) } };
  if ((m = t.match(/^([A-Za-z_]\w*)\s*=(?!=)\s*(.+)$/))) return { kind: "assign", name: m[1], value: ex(m[2]) };
  return { kind: "expr", value: ex(t) };
}
export function compile(lines) {
  const items = [];
  lines.forEach((raw, idx) => {
    const text = raw.replace(/\s+$/, ""), stripped = text.trim();
    if (!stripped || stripped.startsWith("#")) return;
    // The real indent, in spaces (a tab counts as 4), compared exactly like Python does:
    // a line indented 2 spaces under a block indented 4 is an error, not "close enough"
    const lead = text.match(/^[ \t]*/)[0];
    items.push({ line: idx + 1, ind: lead.replace(/\t/g, "    ").length, text: stripped });
  });
  const opensBlock = t => t.replace(/\s+#[^"']*$/, "").endsWith(":");
  // Line by line, like Python: indentation of this line, then its syntax, then else/elif placement
  const blocks = [{ ind: 0, last: null }];
  let opens = false;
  for (const it of items) {
    const top = blocks[blocks.length - 1];
    if (opens) { if (it.ind <= top.ind) throw new PyErr("IndentationError", "expected an indented block", it.line); blocks.push({ ind: it.ind, last: null }); }
    else if (it.ind > top.ind) throw new PyErr("IndentationError", "unexpected indent", it.line);
    else if (it.ind < top.ind) {
      while (blocks[blocks.length - 1].ind > it.ind) blocks.pop();
      if (blocks[blocks.length - 1].ind !== it.ind) throw new PyErr("IndentationError", "unindent does not match any outer indentation level", it.line);
    }
    it.st = parseStmt(it.text, it.line);
    const b = blocks[blocks.length - 1];
    if ((it.st.kind === "elif" || it.st.kind === "else") && !(b.last === "if" || b.last === "elif")) throw syntaxErr(it.line);
    b.last = it.st.kind;
    opens = opensBlock(it.text);
  }
  if (opens && items.length) throw new PyErr("IndentationError", "expected an indented block", items[items.length - 1].line);
  const root = { kids: [] }, stack = [{ ind: -1, node: root }];
  for (const it of items) {
    while (stack[stack.length - 1].ind >= it.ind) stack.pop();
    const node = Object.assign({}, it.st, { line: it.line, kids: [] });
    stack[stack.length - 1].node.kids.push(node);
    if (opensBlock(it.text)) stack.push({ ind: it.ind, node });
  }
  (function link(list) {
    for (let k = 0; k < list.length; k++) {
      const n = list[k];
      link(n.kids);
      if (n.kind === "if") n.branches = [{ cond: n.cond, kids: n.kids, line: n.line }];
      if (n.kind === "elif" || n.kind === "else") {
        const prev = list[k - 1];
        if (!prev || prev.kind !== "if" || prev.closed) throw syntaxErr(n.line);
        if (n.kind === "elif") prev.branches.push({ cond: n.cond, kids: n.kids, line: n.line });
        else { prev.elseKids = n.kids; prev.elseLine = n.line; prev.closed = true; }
        list.splice(k, 1); k--;
      }
    }
  })(root.kids);
  // Like Python, return is only allowed inside a def
  (function inDef(list, ok) {
    for (const n of list) {
      if (n.kind === "return" && !ok) throw new PyErr("SyntaxError", "'return' outside function", n.line);
      inDef(n.kids, ok || n.kind === "def");
      for (const br of n.branches || []) if (br.kids !== n.kids) inDef(br.kids, ok);
      if (n.elseKids) inDef(n.elseKids, ok);
    }
  })(root.kids, false);
  return root.kids;
}

/* ---------- values ----------
   int: a JS number. float: a PyFloat, so 3.0 stays a float and prints as "3.0".
   list: a PyList (a real JS array). Open file: a PyFile. Each prints itself the Python way,
   so String(value) in a variables panel shows what print() would. */
class PyFloat { constructor(f) { this.f = f; } toString() { return pyStr(this); } }
class PyList extends Array { toString() { return pyStr(this); } }
class PyFile { constructor(name, mode) { Object.assign(this, { file: true, name, mode, pos: 0, closed: false }); } toString() { return pyStr(this); } }
class PyFunc { constructor(name, params, kids) { Object.assign(this, { name, params, kids }); } toString() { return pyStr(this); } }
const mkList = a => Object.setPrototypeOf(a, PyList.prototype);
const mkF = x => new PyFloat(x);
const isF = v => v instanceof PyFloat;
const numv = v => (isF(v) ? v.f : v);
const isNum = v => typeof v === "number" || isF(v);

const pyType = v => (v instanceof PyFunc ? "function" : v instanceof PyFile ? "TextIOWrapper" : Array.isArray(v) ? "list" : isF(v) ? "float" : v && v.cls ? "type" : v && v.range ? "range" : typeof v === "string" ? "str" : typeof v === "boolean" ? "bool" : v === null || v === undefined ? "NoneType" : v && v.img ? "Image" : v && v.fn ? "function" : Number.isInteger(v) ? "int" : "float");
// How Python shows text inside a list: in single quotes, unless the text has a ' in it
const strRepr = s => { const q = s.includes("'") && !s.includes('"') ? '"' : "'"; return q + s.replace(/\\/g, "\\\\").split(q).join("\\" + q).replace(/\n/g, "\\n") + q; };
function pyStr(v) {
  if (v instanceof PyFunc) return `<function ${v.name}>`;
  if (v instanceof PyFile) return `<io.TextIOWrapper name='${v.name}' mode='${v.mode}'>`;
  if (Array.isArray(v)) return "[" + v.map(x => (typeof x === "string" ? strRepr(x) : pyStr(x))).join(", ") + "]";
  if (isF(v)) { const x = v.f; if (!isFinite(x)) return x > 0 ? "inf" : x < 0 ? "-inf" : "nan"; return Number.isInteger(x) ? x.toFixed(1) : String(x); }
  if (v && v.cls) return `<class '${v.cls}'>`;
  if (v === true) return "True";
  if (v === false) return "False";
  if (v === null || v === undefined) return "None";
  if (v && v.img) return "Image." + v.img;
  if (v && v.fn) return "<function>";
  if (v && v.range) return "range(" + v.args.join(", ") + ")";
  return String(v);
}
export const pyRepr = v => (typeof v === "string" ? `"${v}"` : pyStr(v));
const pyEq = (a, b) => {
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x, i) => pyEq(x, b[i]));
  if (isNum(a) && isNum(b)) return numv(a) === numv(b);
  return a === b || (!!a && !!b && !!a.img && a.img === b.img);
};
// The real position for seq[i] (negative counts from the end), or an IndexError
function seqIndex(seq, i, what) {
  if (typeof i !== "number") throw new PyErr("TypeError", `${what} indices must be integers, not ${pyType(i)}`);
  const n = seq.length, k = i < 0 ? n + i : i;
  if (k < 0 || k >= n) throw new PyErr("IndexError", `${what} index out of range`);
  return k;
}
const truthy = v => !(v === false || v === 0 || v === "" || v === null || v === undefined || (isF(v) && v.f === 0) || (Array.isArray(v) && !v.length));
const dotted = n => (n.t === "name" ? n.v : n.t === "attr" ? (dotted(n.obj) ? dotted(n.obj) + "." + n.name : null) : null);
const DUNDER = { "<": "__lt__", ">": "__gt__", "<=": "__le__", ">=": "__ge__", "-": "__sub__", "*": "__mul__", "/": "__truediv__", "//": "__floordiv__", "%": "__mod__", "+": "__add__" };
const asInt = v => { if (typeof v !== "number" || !Number.isInteger(v)) throw new PyErr("TypeError", `'${pyType(v)}' object cannot be interpreted as an integer`); return v; };

/* ---------- modules, files, list and text methods ---------- */
// listdir() and friends only exist after "from os import *" (or os.listdir() after "import os")
const OS_NAMES = ["listdir", "remove", "size"];
const MODULES = { microbit: ["display", "Image", "sleep", "button_a", "button_b", "pin0", "pin1", "pin2", "accelerometer", "compass", "microphone", "SoundEvent", "temperature", "running_time", "speaker"], os: OS_NAMES, random: ["randint"], music: ["pitch"] };
// The micro:bit's storage is env.fs (file name -> contents); tell the page whenever it changes
function files(c) { if (c.env.onFiles) c.env.onFiles(c.env.fs); }
const enoent = () => new PyErr("OSError", "[Errno 2] ENOENT");
function readable(f) {
  if (f.closed) throw new PyErr("ValueError", "I/O operation on closed file");
  if (f.mode !== "r") throw new PyErr("OSError", "file isn't open for reading");
}
const FILE_METHODS = {
  read: (f, a, c) => { readable(f); const all = c.env.fs[f.name] || "", out = all.slice(f.pos); f.pos = all.length; return out; },
  readlines: (f, a, c) => { readable(f); const all = c.env.fs[f.name] || "", rest = all.slice(f.pos); f.pos = all.length; return mkList(rest.match(/[^\n]*\n|[^\n]+$/g) || []); },
  write: (f, a, c) => {
    if (f.closed) throw new PyErr("ValueError", "I/O operation on closed file");
    if (f.mode === "r") throw new PyErr("OSError", "file isn't open for writing");
    if (typeof a[0] !== "string") throw new PyErr("TypeError", "object with buffer protocol required");
    c.env.fs[f.name] += a[0]; files(c); return [...a[0]].length;
  },
  close: (f) => { f.closed = true; return null; }
};
const LIST_METHODS = {
  append: (l, a) => { if (a.length !== 1) throw new PyErr("TypeError", `append() takes exactly one argument (${a.length} given)`); l.push(a[0]); return null; },
  remove: (l, a) => { const k = l.findIndex(x => pyEq(x, a[0])); if (k < 0) throw new PyErr("ValueError", "list.remove(x): x not in list"); l.splice(k, 1); return null; },
  insert: (l, a) => {
    if (a.length !== 2) throw new PyErr("TypeError", `insert() takes exactly 2 arguments (${a.length} given)`);
    let i = asInt(a[0]);
    const n = l.length; if (i < 0) i = Math.max(0, n + i); if (i > n) i = n;
    l.splice(i, 0, a[1]); return null;
  },
  pop: (l, a) => {
    if (a.length) asInt(a[0]);
    if (!l.length) throw new PyErr("IndexError", "pop from empty list");
    const i = a.length ? a[0] : -1, n = l.length, k = i < 0 ? n + i : i;
    if (k < 0 || k >= n) throw new PyErr("IndexError", "pop index out of range");
    return l.splice(k, 1)[0];
  },
  index: (l, a) => { const k = l.findIndex(x => pyEq(x, a[0])); if (k < 0) throw new PyErr("ValueError", "object not in sequence"); return k; },
  count: (l, a) => l.filter(x => pyEq(x, a[0])).length,
  reverse: (l) => { l.reverse(); return null; },
  sort: (l) => {
    const nums = l.every(isNum), strs = l.every(x => typeof x === "string");
    if (!nums && !strs) throw new PyErr("TypeError", "unsupported types for __lt__: 'str', 'int'");
    l.sort((x, y) => (nums ? numv(x) - numv(y) : x < y ? -1 : x > y ? 1 : 0)); return null;
  }
};
const strArgs = (name, a, n) => {
  if (a.length !== n) throw new PyErr("TypeError", `${name}() takes ${n} argument${n === 1 ? "" : "s"} (${a.length} given)`);
  for (const x of a) if (typeof x !== "string") throw new PyErr("TypeError", `can't convert '${pyType(x)}' object to str implicitly`);
};
const STR_METHODS = {
  upper: s => s.toUpperCase(),
  lower: s => s.toLowerCase(),
  strip: s => s.trim(),
  replace: (s, a) => { strArgs("replace", a, 2); return a[0] === "" ? a[1] + [...s].join(a[1]) + a[1] : s.split(a[0]).join(a[1]); },
  split: (s, a) => {
    if (!a.length) return mkList(s.split(/\s+/).filter(Boolean));
    strArgs("split", a, 1);
    if (a[0] === "") throw new PyErr("ValueError", "empty separator");
    return mkList(s.split(a[0]));
  },
  startswith: (s, a) => { strArgs("startswith", a, 1); return s.startsWith(a[0]); },
  endswith: (s, a) => { strArgs("endswith", a, 1); return s.endsWith(a[0]); },
  find: (s, a) => { strArgs("find", a, 1); return s.indexOf(a[0]); },
  count: (s, a) => { strArgs("count", a, 1); return a[0] === "" ? [...s].length + 1 : s.split(a[0]).length - 1; },
  isdigit: s => /^\d+$/.test(s)
};
// The items a for loop (or list(), in, min() ...) goes through, or null if it can't go through v
const items = v => (v && v.range ? v.range : typeof v === "string" ? [...v] : Array.isArray(v) ? v.slice() : null);
const iterOf = v => { const it = items(v); if (!it) throw new PyErr("TypeError", `'${pyType(v)}' object isn't iterable`); return it; };
function extreme(a, name, pick) {
  const vals = a.length === 1 ? iterOf(a[0]) : a;
  if (!vals.length) throw new PyErr("ValueError", `${name}() arg is an empty sequence`);
  return vals.reduce((best, x) => {
    const ok = (isNum(best) && isNum(x)) || (typeof best === "string" && typeof x === "string");
    if (!ok) throw new PyErr("TypeError", `unsupported types for __lt__: '${pyType(x)}', '${pyType(best)}'`);
    return pick(numv(x), numv(best)) ? x : best;
  });
}

const BUILTINS = {
  "print": async (a, c) => c.env.serial(a.map(pyStr).join(" ")),
  "sleep": async (a, c) => { if (!isNum(a[0])) throw new PyErr("TypeError", `can't convert ${pyType(a[0])} to int`); return c.s.sleep(numv(a[0])); },
  "display.scroll": async (a, c) => { const t = pyStr(a[0]); if (c.env.onScroll) c.env.onScroll(t); await c.env.board.scroll(t, c.s, c.env.scrollDelay || 85); },
  "display.show": async (a, c) => {
    const v = a[0];
    if (v && v.img) { c.env.board.show(v.img); if (c.env.onShow) c.env.onShow(v.img, true); return; }
    const t = pyStr(v);
    for (const ch of t) { c.env.board.showChar(ch); if (t.length > 1) await c.s.sleep(400); }
    if (c.env.onShow) c.env.onShow(t);
  },
  "display.clear": async (a, c) => { c.env.board.clear(); if (c.env.onClear) c.env.onClear(); },
  "display.set_pixel": async (a, c) => {
    if (a.length !== 3) throw new PyErr("TypeError", `function takes 3 positional arguments but ${a.length} were given`);
    const [x, y, v] = a;
    if (![x, y, v].every(n => Number.isInteger(n))) throw new PyErr("TypeError", "can't convert to int");
    if (x < 0 || x > 4 || y < 0 || y > 4) throw new PyErr("ValueError", "index out of bounds");
    if (v < 0 || v > 9) throw new PyErr("ValueError", "brightness out of bounds");
    c.env.board.setPixel(x, y, v);
  },
  "display.get_pixel": async (a, c) => {
    const [x, y] = a;
    if (!Number.isInteger(x) || !Number.isInteger(y) || x < 0 || x > 4 || y < 0 || y > 4) throw new PyErr("ValueError", "index out of bounds");
    return c.env.board.getPixel(x, y);
  },
  "display.read_light_level": async (a, c) => c.env.sensors.light,
  "music.pitch": async (a, c) => { const ms = a[1] === undefined ? 200 : numv(a[1]); c.env.speaker.play(numv(a[0]), ms); if (c.env.onPitch) c.env.onPitch(numv(a[0])); await c.s.sleep(ms); },
  "button_a.is_pressed": async (a, c) => c.env.sensors.a,
  "button_b.is_pressed": async (a, c) => c.env.sensors.b,
  "button_a.was_pressed": async (a, c) => { const v = c.env.sensors.aLatch; c.env.sensors.aLatch = false; return v; },
  "button_b.was_pressed": async (a, c) => { const v = c.env.sensors.bLatch; c.env.sensors.bLatch = false; return v; },
  "pin1.read_analog": async (a, c) => c.env.sensors.pin1,
  "microphone.set_threshold": async (a, c) => { c.env.sensors.threshold = a[1]; },
  "microphone.was_event": async (a, c) => { const v = c.env.sensors.loud; c.env.sensors.loud = false; return v; },
  "random.randint": async a => a[0] + Math.floor(Math.random() * (a[1] - a[0] + 1)),
  "int": async a => {
    if (isNum(a[0])) return Math.trunc(numv(a[0]));
    if (typeof a[0] === "string" && /^\s*[-+]?\d+\s*$/.test(a[0])) return parseInt(a[0], 10);
    throw new PyErr("ValueError", `invalid syntax for integer with base 10: ${typeof a[0] === "string" ? strRepr(a[0]) : pyStr(a[0])}`);
  },
  "float": async a => {
    if (isNum(a[0])) return mkF(numv(a[0]));
    if (typeof a[0] === "string" && /^\s*[-+]?(\d+\.?\d*|\.\d+)\s*$/.test(a[0])) return mkF(parseFloat(a[0]));
    throw new PyErr("ValueError", `could not convert string to float: ${typeof a[0] === "string" ? strRepr(a[0]) : pyStr(a[0])}`);
  },
  "len": async a => {
    if (typeof a[0] === "string") return [...a[0]].length;
    if (Array.isArray(a[0])) return a[0].length;
    if (a[0] && a[0].range) return a[0].range.length;
    throw new PyErr("TypeError", `object of type '${pyType(a[0])}' has no len()`);
  },
  "type": async a => ({ cls: pyType(a[0]) }),
  "list": async a => mkList(a.length ? iterOf(a[0]) : []),
  "str": async a => (a.length ? pyStr(a[0]) : ""),
  "min": async a => extreme(a, "min", (x, best) => x < best),
  "max": async a => extreme(a, "max", (x, best) => x > best),
  "abs": async a => { if (!isNum(a[0])) throw new PyErr("TypeError", `unsupported type for __abs__: '${pyType(a[0])}'`); return isF(a[0]) ? mkF(Math.abs(a[0].f)) : Math.abs(a[0]); },
  "round": async a => {
    if (!isNum(a[0])) throw new PyErr("TypeError", `type ${pyType(a[0])} doesn't define __round__ method`);
    // Python rounds halves to the even number: round(2.5) is 2
    const x = numv(a[0]), r = Math.round(x), even = Math.abs(x % 1) === 0.5 && r % 2 ? r - 1 : r;
    if (a.length < 2) return even;
    const p = 10 ** asInt(a[1]);
    return mkF(Math.round(x * p) / p);
  },
  "range": async a => {
    if (!a.length || a.length > 3) throw new PyErr("TypeError", "range expected 1 to 3 arguments");
    for (const x of a) if (typeof x !== "number" || !Number.isInteger(x)) throw new PyErr("TypeError", isF(x) ? "can't convert float to int" : `can't convert ${pyType(x)} to int`);
    const [s, e, st] = a.length === 1 ? [0, a[0], 1] : [a[0], a[1], a.length > 2 ? a[2] : 1];
    if (st === 0) throw new PyErr("ValueError", "zero step for range()");
    const out = [];
    for (let v = s; st > 0 ? v < e : v > e; v += st) { out.push(v); if (out.length > 10000) break; }
    return { range: out, args: a };
  },
  "input": async (a, c) => c.env.input(a.length ? pyStr(a[0]) : ""),
  "temperature": async (a, c) => c.env.sensors.temp,
  "open": async (a, c) => {
    const name = a[0], mode = a.length > 1 ? a[1] : "r";
    if (typeof name !== "string") throw new PyErr("TypeError", `expected str, got ${pyType(name)}`);
    if (typeof mode !== "string" || !["r", "w"].includes(mode)) throw new PyErr("ValueError", `invalid mode: ${typeof mode === "string" ? "'" + mode + "'" : pyStr(mode)}`);
    const fs = c.env.fs;
    if (mode === "r" && !(name in fs)) throw enoent();
    // "w" makes the file, or wipes it if it's already there
    if (mode === "w") { fs[name] = ""; files(c); }
    return new PyFile(name, mode);
  },
  "listdir": async (a, c) => mkList(Object.keys(c.env.fs)),
  "remove": async (a, c) => { if (!(a[0] in c.env.fs)) throw enoent(); delete c.env.fs[a[0]]; files(c); return null; },
  "size": async (a, c) => { if (!(a[0] in c.env.fs)) throw enoent(); return [...c.env.fs[a[0]]].length; }
};
for (const n of OS_NAMES) BUILTINS["os." + n] = BUILTINS[n];

// Is this os name usable here? listdir() needs "from os import *" or "from os import listdir"
const osOk = (c, d) => (OS_NAMES.includes(d) ? c.star.has("os") || c.names.has(d) : d.startsWith("os.") ? c.modules.has("os") : true);
function osCheck(c, d) {
  if (osOk(c, d)) return;
  throw new PyErr("NameError", `name '${d.startsWith("os.") ? "os" : d}' isn't defined`);
}

async function ev(n, c) {
  switch (n.t) {
    case "num": return n.float ? mkF(n.v) : n.v;
    case "str": return n.v;
    case "list": { const out = mkList([]); for (const it of n.items) out.push(await ev(it, c)); return out; }
    case "index": {
      const o = await ev(n.obj, c), i = await ev(n.idx, c);
      if (Array.isArray(o)) return o[seqIndex(o, i, "list")];
      if (typeof o === "string") { const ch = [...o]; return ch[seqIndex(ch, i, "string")]; }
      throw new PyErr("TypeError", `'${pyType(o)}' object isn't subscriptable`);
    }
    case "name":
      if (n.v === "True") return true;
      if (n.v === "False") return false;
      if (n.v === "None") return null;
      if (n.v in c.vars) return c.vars[n.v];
      if (BUILTINS[n.v] && osOk(c, n.v)) return { fn: n.v };
      throw new PyErr("NameError", `name '${n.v}' isn't defined`);
    case "attr": {
      const d = dotted(n);
      if (d && d.startsWith("Image.")) { if (IMAGES[n.name]) return { img: n.name }; throw new PyErr("AttributeError", `type object 'Image' has no attribute '${n.name}'`); }
      if (d === "SoundEvent.LOUD") return "LOUD";
      if (d && BUILTINS[d] && !(n.obj.t === "name" && n.obj.v in c.vars)) { osCheck(c, d); return { fn: d }; }
      // A method looked up but not called, like print(name.upper)
      if (n.obj.t !== "name" || n.obj.v in c.vars) {
        const obj = await ev(n.obj, c);
        if (typeof obj === "string" && STR_METHODS[n.name]) return { fn: "str." + n.name };
        if (Array.isArray(obj) && LIST_METHODS[n.name]) return { fn: "list." + n.name };
        if (obj instanceof PyFile && FILE_METHODS[n.name]) return { fn: "file." + n.name };
        throw new PyErr("AttributeError", `'${pyType(obj)}' object has no attribute '${n.name}'`);
      }
      throw new PyErr("AttributeError", `object has no attribute '${n.name}'`);
    }
    case "call": {
      const d = dotted(n.fn);
      const onValue = n.fn.t === "attr" && (n.fn.obj.t !== "name" || n.fn.obj.v in c.vars);
      // A method on a value: name.upper(), nums.append(4), file.write("hi")
      if (onValue) {
        const obj = await ev(n.fn.obj, c);
        const args = [];
        for (const a of n.args) args.push(await ev(a, c));
        const m = n.fn.name;
        if (typeof obj === "string" && STR_METHODS[m]) return STR_METHODS[m](obj, args);
        if (obj instanceof PyFile && FILE_METHODS[m]) return FILE_METHODS[m](obj, args, c);
        if (Array.isArray(obj) && LIST_METHODS[m]) {
          const res = LIST_METHODS[m](obj, args);
          // The list changed in place, so the variables panel needs to know
          if (c.env.onVars) c.env.onVars(c.vars, n.fn.obj.t === "name" ? n.fn.obj.v : null);
          return res;
        }
        throw new PyErr("AttributeError", `'${pyType(obj)}' object has no attribute '${m}'`);
      }
      // A function the program made with def
      if (n.fn.t === "name" && c.vars[n.fn.v] instanceof PyFunc) {
        const args = [];
        for (const a of n.args) args.push(await ev(a, c));
        return c.call(c.vars[n.fn.v], args);
      }
      if (d && BUILTINS[d]) osCheck(c, d);
      if (!d || !BUILTINS[d]) {
        if (n.fn.t === "name" && n.fn.v in c.vars) throw new PyErr("TypeError", `'${pyType(c.vars[n.fn.v])}' object isn't callable`);
        await ev(n.fn, c);
        throw new PyErr("TypeError", "object isn't callable");
      }
      const args = [];
      for (const a of n.args) args.push(await ev(a, c));
      return BUILTINS[d](args, c);
    }
    case "not": return !truthy(await ev(n.a, c));
    case "and": { const a = await ev(n.a, c); return truthy(a) ? ev(n.b, c) : a; }
    case "or": { const a = await ev(n.a, c); return truthy(a) ? a : ev(n.b, c); }
    case "neg": { const a = await ev(n.a, c); if (!isNum(a)) throw new PyErr("TypeError", `unsupported type for __neg__: '${pyType(a)}'`); return isF(a) ? mkF(-a.f) : -a; }
    case "in": {
      const a = await ev(n.a, c), b = await ev(n.b, c);
      if (typeof b === "string") { if (typeof a !== "string") throw new PyErr("TypeError", `'in <string>' requires string as left operand, not ${pyType(a)}`); return b.includes(a); }
      const it = items(b);
      if (!it) throw new PyErr("TypeError", `argument of type '${pyType(b)}' is not iterable`);
      return it.some(x => pyEq(x, a));
    }
    case "bin": {
      const a = await ev(n.a, c), b = await ev(n.b, c);
      if (n.op === "+") {
        if (Array.isArray(a) && Array.isArray(b)) return mkList(a.concat(b));
        if (Array.isArray(a)) throw new PyErr("TypeError", `can only concatenate list (not "${pyType(b)}") to list`);
        if (typeof a === "string" && typeof b === "string") return a + b;
        if (typeof a === "string") throw new PyErr("TypeError", `can't convert '${pyType(b)}' object to str implicitly`);
      }
      if (n.op === "*") {
        // "ab" * 3 and [0] * 5 repeat the text or list
        const seqA = typeof a === "string" || Array.isArray(a), seqB = typeof b === "string" || Array.isArray(b);
        const [s, k] = seqA ? [a, b] : seqB ? [b, a] : [null, null];
        if (s !== null) {
          if (typeof k !== "number") throw new PyErr("TypeError", `can't multiply sequence by non-int of type '${pyType(k)}'`);
          if (Array.isArray(s)) { let r = []; for (let j = 0; j < k; j++) r = r.concat(s); return mkList(r); }
          return k > 0 ? s.repeat(k) : "";
        }
      }
      if (!isNum(a) || !isNum(b)) throw new PyErr("TypeError", `unsupported types for ${DUNDER[n.op]}: '${pyType(a)}', '${pyType(b)}'`);
      const x = numv(a), y = numv(b), fl = isF(a) || isF(b);
      if ((n.op === "/" || n.op === "//" || n.op === "%") && y === 0) throw new PyErr("ZeroDivisionError", "division by zero");
      // / always gives a float in Python 3, even 6 / 2
      if (n.op === "/") return mkF(x / y);
      const r = n.op === "+" ? x + y : n.op === "-" ? x - y : n.op === "*" ? x * y : n.op === "//" ? Math.floor(x / y) : ((x % y) + y) % y;
      return fl ? mkF(r) : r;
    }
    case "cmp": {
      const a = await ev(n.a, c), b = await ev(n.b, c);
      const eq = pyEq(a, b);
      if (n.op === "==") return eq;
      if (n.op === "!=") return !eq;
      const bothNum = isNum(a) && isNum(b), bothStr = typeof a === "string" && typeof b === "string";
      if (!bothNum && !bothStr) throw new PyErr("TypeError", `unsupported types for ${DUNDER[n.op]}: '${pyType(a)}', '${pyType(b)}'`);
      const x = bothNum ? numv(a) : a, y = bothNum ? numv(b) : b;
      return n.op === "<" ? x < y : n.op === ">" ? x > y : n.op === "<=" ? x <= y : x >= y;
    }
  }
  throw new PyErr("SyntaxError", "invalid syntax");
}
// env: board, sensors, speaker, serial(text), serialErr(text), input(prompt), mark(n), cond(n, v), pace, loopPace, onLoop, onVars,
// fs (file name -> contents, changed in place) and onFiles(fs) after a file is made, written or removed
export async function runProgram(nodes, env, s) {
  const c = { vars: {}, env, s, star: new Set(), names: new Set(), modules: new Set() };
  env.fs = env.fs || {};
  const pace = env.pace === undefined ? 250 : env.pace;
  async function block(list) { for (const n of list) await stmt(n); }
  let depth = 0;
  c.call = async (fn, args) => {
    if (args.length !== fn.params.length) throw new PyErr("TypeError", `function takes ${fn.params.length} positional argument${fn.params.length === 1 ? "" : "s"} but ${args.length} were given`);
    if (depth >= 100) throw new PyErr("RuntimeError", "maximum recursion depth exceeded");
    // Parameters and variables set inside are local; the function can still read the program's variables
    const outer = c.vars, local = Object.create(outer);
    fn.params.forEach((p, k) => { local[p] = args[k]; });
    c.vars = local; depth++;
    if (env.onVars) env.onVars(c.vars, null);
    try { await block(fn.kids); return null; } catch (e) { if (e instanceof Return) return e.v; throw e; } finally {
      c.vars = outer; depth--;
      if (env.onVars) env.onVars(c.vars, null);
    }
  };
  async function stmt(n) {
    env.mark(n.line);
    try {
      switch (n.kind) {
        case "pass": await s.sleep(pace / 3); break;
        case "import": {
          if (!(n.mod in MODULES)) throw new PyErr("ImportError", `no module named '${n.mod}'`);
          if (n.whole) c.modules.add(n.mod);
          else for (const nm of n.names) {
            if (nm === "*") c.star.add(n.mod);
            else if (!MODULES[n.mod].includes(nm)) throw new PyErr("ImportError", `cannot import name '${nm}'`);
            else c.names.add(nm);
          }
          await s.sleep(pace / 3);
          break;
        }
        case "with": {
          const f = await ev(n.expr, c);
          c.vars[n.name] = f;
          if (env.onVars) env.onVars(c.vars, n.name);
          await s.sleep(pace);
          // The file closes when the with block ends, even if it ends with an error
          try { await block(n.kids); } finally { if (f instanceof PyFile) f.closed = true; }
          break;
        }
        case "while":
          for (;;) {
            const v = truthy(await ev(n.cond, c));
            env.cond(n.line, v);
            if (!v) { await s.sleep(pace); break; }
            await s.sleep(env.loopPace === undefined ? pace : env.loopPace);
            try { await block(n.kids); } catch (e) { if (e === BREAK) break; throw e; }
            if (env.onLoop) env.onLoop();
            env.mark(n.line);
          }
          break;
        case "for": {
          // A copy, so changing the list inside the loop doesn't change what the loop goes through
          const vals = iterOf(await ev(n.iter, c));
          for (const v of vals) {
            env.mark(n.line);
            c.vars[n.name] = v;
            if (env.onVars) env.onVars(c.vars, n.name);
            await s.sleep(env.loopPace === undefined ? pace : env.loopPace);
            try { await block(n.kids); } catch (e) { if (e === BREAK) break; throw e; }
            if (env.onLoop) env.onLoop();
          }
          if (env.onVars) env.onVars(c.vars, null);
          break;
        }
        case "if": {
          let ran = false;
          for (const br of n.branches) {
            env.mark(br.line);
            const v = truthy(await ev(br.cond, c));
            env.cond(br.line, v);
            await s.sleep(pace);
            if (v) { await block(br.kids); ran = true; break; }
          }
          if (!ran && n.elseKids) { env.mark(n.elseLine); await s.sleep(pace); await block(n.elseKids); }
          break;
        }
        case "setitem": {
          if (!(n.name in c.vars)) throw new PyErr("NameError", `name '${n.name}' isn't defined`);
          const o = c.vars[n.name], i = await ev(n.idx, c), v = await ev(n.value, c);
          if (!Array.isArray(o)) throw new PyErr("TypeError", `'${pyType(o)}' object doesn't support item assignment`);
          o[seqIndex(o, i, "list assignment")] = v;
          if (env.onVars) env.onVars(c.vars, n.name);
          await s.sleep(pace);
          break;
        }
        case "assign":
          c.vars[n.name] = await ev(n.value, c);
          if (env.onVars) env.onVars(c.vars, n.name);
          await s.sleep(pace);
          break;
        case "expr": await ev(n.value, c); await s.sleep(pace / 2); break;
        case "break": await s.sleep(pace); throw BREAK;
        case "def":
          c.vars[n.name] = new PyFunc(n.name, n.params, n.kids);
          if (env.onVars) env.onVars(c.vars, n.name);
          await s.sleep(pace / 3);
          break;
        case "return": { const v = n.value ? await ev(n.value, c) : null; await s.sleep(pace / 2); throw new Return(v); }
      }
    } catch (e) {
      if (e instanceof PyErr && !e.line) e.line = n.line;
      throw e;
    }
  }
  await block(nodes);
}
function traceback(e, compileTime) {
  return compileTime
    ? `  File "main.py", line ${e.line}\n${e.type}: ${e.msg}`
    : `Traceback (most recent call last):\n  File "main.py", line ${e.line}, in <module>\n${e.type}: ${e.msg}`;
}
// Compile and run. Errors go to env.serialErr(text) and the failing line to env.mark(n).
// Returns "ok", "error" or "stopped".
export async function execute(lines, env, s) {
  let nodes;
  try { nodes = compile(lines); } catch (e) {
    if (!(e instanceof PyErr)) throw e;
    env.mark(e.line);
    env.serialErr(traceback(e, true));
    if (env.onError) env.onError(e);
    return "error";
  }
  try { await runProgram(nodes, env, s); env.mark(0); return "ok"; } catch (e) {
    if (e === CANCEL) return "stopped";
    if (!(e instanceof PyErr)) throw e;
    env.mark(e.line);
    env.serialErr(traceback(e, false));
    if (env.onError) env.onError(e);
    return "error";
  }
}
