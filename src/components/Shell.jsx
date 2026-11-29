import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle.jsx";
import { cx } from "./ui.jsx";

/* The lab page frame: a top bar, a sidebar with the lab's contents, and one view at a time in the main area.
   groups: [{ id, title, count, open, items: [{ id, label, status: "done" | "todo" | "build" | "intro" }] }]
   current: { group, item } · pathOf(group, item): the address of an item · menu: the contents of the "Print & reset" menu */
export default function Shell({ title, progress, groups, current, pathOf, menu, note, children }) {
  const [navOpen, setNavOpen] = useState(false);
  const curGroup = groups.find(g => g.id === current.group);
  const curItem = curGroup && curGroup.items.find(i => i.id === current.item);
  const pct = progress.total ? Math.round(100 * progress.done / progress.total) : 0;

  // Moving inside a lab replaces the address (Back leaves the lab) and starts the new view at the top
  function went() { setNavOpen(false); window.scrollTo({ top: 0 }); }

  return (
    <div className="shell">
      <header className="shell-top">
        <Link className="shell-home" to="/">← All labs</Link>
        <h1 className="shell-title">{title}</h1>
        <div className="shell-progress" title={`${progress.done} of ${progress.total} done`}>
          <div className="shell-bar" role="progressbar" aria-label="Lab progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow={pct}><i style={{ width: pct + "%" }} /></div>
          <span>{progress.done}/{progress.total}</span>
        </div>
        <div className="shell-tools">
          <ThemeToggle />
          {menu && <Menu label="Print & reset">{menu}</Menu>}
        </div>
      </header>

      <div className="shell-body">
        <button type="button" className="shell-navtoggle" aria-expanded={navOpen} aria-controls="shell-nav" onClick={() => setNavOpen(!navOpen)}>
          <span>{curGroup ? curGroup.title : "Contents"}{curItem ? " · " + curItem.label : ""}</span>
          <span aria-hidden="true">{navOpen ? "▴" : "▾"}</span>
        </button>
        <nav id="shell-nav" className={cx("shell-nav", navOpen && "open")} aria-label="Lab contents">
          {groups.map(g => {
            const isCur = g.id === current.group;
            return (
              <div key={g.id} className={cx("nav-group", isCur && "cur")}>
                <Link className="nav-topic" to={pathOf(g.id, g.items[0].id)} replace onClick={went}>
                  <span>{g.title}</span>
                  {g.count && <span className="nav-count">{g.count}</span>}
                </Link>
                {isCur && (
                  <ol className="nav-items">
                    {g.items.map(it => (
                      <li key={it.id}>
                        <Link to={pathOf(g.id, it.id)} replace onClick={went} aria-current={it.id === current.item ? "page" : undefined}
                          className={cx("nav-item", "is-" + it.status)}>
                          <span className="nav-dot" aria-hidden="true">{it.status === "done" ? "✓" : ""}</span>
                          <span className="nav-label">{it.label}</span>
                          {it.status === "done" && <span className="sr-only"> (done)</span>}
                        </Link>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            );
          })}
          {note && <p className="nav-note">{note}</p>}
        </nav>

        <main className="shell-main">{children}</main>
      </div>
    </div>
  );
}

// A small disclosure menu in the top bar. Closes on Escape or a click outside.
function Menu({ label, children }) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  useEffect(() => {
    if (!open) return;
    const onDown = e => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    const onKey = e => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);
  return (
    <div className="menu" ref={box}>
      <button type="button" className="menu-btn" aria-expanded={open} onClick={() => setOpen(!open)}>{label} <span aria-hidden="true">▾</span></button>
      {open && <div className="menu-panel">{children}</div>}
    </div>
  );
}

// The student's name (kept in this browser, used only on the printout or copied work)
export const NAME_KEY = "ictprg302-student-name";
export function useStudentName() {
  const [name, setName] = useState(() => { try { return localStorage.getItem(NAME_KEY) || ""; } catch (e) { return ""; } });
  const update = v => { setName(v); try { localStorage.setItem(NAME_KEY, v.trim()); } catch (e) { /* ignore */ } };
  return [name, update];
}

export function NameField({ name, onChange, label = "Your name (for the printout)" }) {
  return (
    <label className="menu-field">{label}
      <input type="text" autoComplete="name" value={name} onChange={e => onChange(e.target.value)} />
    </label>
  );
}

// A reset button that asks once before it deletes anything
export function ResetButton({ label, confirmLabel, onReset }) {
  const [sure, setSure] = useState(false);
  return (
    <button type="button" className="btn menu-reset" onBlur={() => setSure(false)}
      onClick={() => { if (sure) onReset(); else setSure(true); }}>{sure ? confirmLabel : label}</button>
  );
}

// Previous / next at the bottom of a view. Each side is null, { label, onClick } or { label, to } (another page).
export function Pager({ prev, next }) {
  const side = (s, cls) => !s ? <span /> : s.to
    ? <Link className={"btn " + cls} to={s.to}>{s.label}</Link>
    : <button type="button" className={"btn " + cls} onClick={s.onClick}>{s.label}</button>;
  return <nav className="pager" aria-label="Previous and next">{side(prev, "")}{side(next, "primary")}</nav>;
}
