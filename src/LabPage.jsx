import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as KINDS from "./activities/index.js";
import Challenges from "./components/Challenges.jsx";
import CodeLab from "./components/CodeLab.jsx";
import Shell, { NameField, Pager, ResetButton, useStudentName } from "./components/Shell.jsx";
import { TipProvider } from "./components/Tooltip.jsx";
import { Activity, cx } from "./components/ui.jsx";

// Activities only re-render when their own props change, not on every keystroke in the code editor
const MEMO = Object.fromEntries(Object.entries(KINDS).map(([k, C]) => [k, memo(C)]));

// A Set kept in localStorage under the same keys as the original pages, so progress carries over.
function useStoredSet(key) {
  const [set, setSet] = useState(() => {
    try { return new Set(JSON.parse(localStorage.getItem(key) || "[]")); } catch (e) { return new Set(); }
  });
  const update = useCallback(fn => setSet(prev => {
    const next = fn(new Set(prev));
    try { localStorage.setItem(key, JSON.stringify([...next])); } catch (e) { /* storage unavailable */ }
    return next;
  }), [key]);
  return [set, update];
}

// Code typed in the editor, per challenge, and which challenges passed there: { code: {id: src}, passed: [ids] }
function useCodeStore(key) {
  const [data, setData] = useState(() => {
    try { const d = JSON.parse(localStorage.getItem(key) || "{}"); return { code: d.code || {}, passed: new Set(d.passed || []) }; }
    catch (e) { return { code: {}, passed: new Set() }; }
  });
  const save = d => { try { localStorage.setItem(key, JSON.stringify({ code: d.code, passed: [...d.passed] })); } catch (e) { /* storage unavailable */ } return d; };
  return {
    ...data,
    setCode: (id, src) => setData(d => save({ ...d, code: { ...d.code, [id]: src } })),
    pass: id => setData(d => (d.passed.has(id) ? d : save({ ...d, passed: new Set(d.passed).add(id) })))
  };
}

const BUILD = "build";

// Every place in the lab, in order: each topic's intro (view ""), its activities, then its challenges (view "build").
function viewsOf(topics, challenges) {
  return topics.flatMap(t => [
    { topic: t, view: "" },
    ...t.acts.map(a => ({ topic: t, view: a.id, act: a })),
    ...(t.real && challenges[t.real.key] ? [{ topic: t, view: BUILD }] : [])
  ]);
}

// "#topic" opens a topic's intro, "#topic/activity" an activity, "#topic/build" its challenges
function placeFromHash(views) {
  try {
    const [t, v = ""] = decodeURIComponent(location.hash.replace("#", "")).split("/");
    const hit = views.find(x => x.topic.id === t && x.view === v);
    if (hit) return { topic: hit.topic.id, view: hit.view };
  } catch (e) { /* ignore */ }
  return { topic: views[0].topic.id, view: "" };
}

export default function LabPage({ lab }) {
  const { meta, topics, activities, challenges } = lab;
  // A lab can add its own one-off activity components (lab.kinds), named by the kind in content.js
  const kinds = useMemo(() => ({ ...MEMO, ...Object.fromEntries(Object.entries(lab.kinds || {}).map(([k, C]) => [k, memo(C)])) }), [lab.kinds]);
  const [done, updateDone] = useStoredSet(meta.key);
  const [chDone, updateCh] = useStoredSet(meta.chKey || meta.key + "-challenges");
  const code = useCodeStore(meta.key.replace(/-progress$/, "") + "-code");
  const labs = useRef({});
  const [views] = useState(() => viewsOf(topics, challenges));
  const [place, setPlace] = useState(() => placeFromHash(views));
  const [name, setName] = useStudentName();

  useEffect(() => {
    const onHash = () => setPlace(placeFromHash(views));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [views]);

  // One stable callback per activity, so finishing one doesn't re-render the others
  const [onDone] = useState(() => Object.fromEntries(topics.flatMap(t => t.acts).map(a => [a.id, () => updateDone(s => s.add(a.id))])));

  function go(topic, view = "") {
    setPlace({ topic, view });
    try { history.replaceState(null, "", "#" + topic + (view ? "/" + view : "")); } catch (e) { /* ignore */ }
    window.scrollTo({ top: 0 });
  }
  function resetProgress() {
    try { localStorage.setItem(meta.key, "[]"); if (meta.chKey) localStorage.setItem(meta.chKey, "[]"); } catch (e) { /* ignore */ }
    try { // clear what passed in the code editor but keep the code itself
      const k = meta.key.replace(/-progress$/, "") + "-code", d = JSON.parse(localStorage.getItem(k) || "{}");
      localStorage.setItem(k, JSON.stringify({ code: d.code || {}, passed: [] }));
    } catch (e) { /* ignore */ }
    location.reload();
  }

  const allActs = topics.flatMap(t => t.acts);
  const groups = topics.map(t => {
    const list = t.real && challenges[t.real.key];
    return {
      id: t.id, title: t.title,
      count: `${t.acts.filter(a => done.has(a.id)).length}/${t.acts.length}`,
      items: [
        { id: "", label: "Introduction", status: "intro" },
        ...t.acts.map((a, i) => ({ id: a.id, label: `${i + 1}. ${a.title}`, status: done.has(a.id) ? "done" : "todo" })),
        ...(list ? [{ id: BUILD, label: `Build it: ${list.length} challenges`, status: "build" }] : [])
      ]
    };
  });

  // Where the pager leads from the current view
  const at = views.findIndex(v => v.topic.id === place.topic && v.view === place.view);
  const label = v => v.view === "" ? `Next topic: ${v.topic.title} →` : v.view === BUILD ? "Build it: challenges →" : `${v.topic.acts.indexOf(v.act) + 1}. ${v.act.title} →`;
  const prevLabel = v => v.view === "" ? `← ${v.topic.title}: introduction` : v.view === BUILD ? `← ${v.topic.title}: challenges` : `← ${v.topic.acts.indexOf(v.act) + 1}. ${v.act.title}`;
  const prev = at > 0 ? { label: prevLabel(views[at - 1]), onClick: () => go(views[at - 1].topic.id, views[at - 1].view) } : null;
  const next = at < views.length - 1
    ? { label: views[at].view === "" && views[at + 1].act ? "Start: " + views[at + 1].act.title + " →" : label(views[at + 1]), onClick: () => go(views[at + 1].topic.id, views[at + 1].view) }
    : meta.next ? { label: meta.next.label, href: meta.next.href } : { label: "Back to all labs →", href: "../index.html" };

  const menu = <>
    <p className="menu-note">No sign-in: your progress is saved in this browser.</p>
    <NameField name={name} onChange={setName} />
    <button type="button" className="btn primary" onClick={() => window.print()}>Print my results</button>
    <ResetButton label="Reset my progress" confirmLabel="Click again to reset this lab" onReset={resetProgress} />
  </>;

  return <TipProvider>
    <Shell title={meta.title || meta.brand} progress={{ done: allActs.filter(a => done.has(a.id)).length, total: allActs.length }}
      groups={groups} current={{ group: place.topic, item: place.view }} onGo={go} menu={menu}
      note="Code runs in a simulator on this page. Test it on a real board in the micro:bit Python editor.">
      {topics.map(t => {
        const here = t.id === place.topic;
        const list = t.real && challenges[t.real.key];
        return (
          // Every activity stays mounted, as in the original pages, so moving around keeps your place
          <div key={t.id} className="topic">
            <section hidden={!(here && place.view === "")} aria-labelledby={"h-" + t.id}>
              <TopicIntro topic={t} done={done} onGo={v => go(t.id, v)} build={list ? list.length : 0} />
            </section>
            {t.acts.map((a, i) => {
              const { kind, data, extra } = activities[a.id];
              const Comp = kinds[kind];
              if (!Comp) throw new Error(`No activity component called ${kind} (activity ${a.id})`);
              const showing = here && place.view === a.id;
              return (
                <div key={a.id} hidden={!showing}>
                  {t.reqs && <Reqs reqs={t.reqs} />}
                  <Activity act={a} done={done.has(a.id)} eyebrow={`${t.title} · ${i + 1} of ${t.acts.length}`}>
                    <Comp act={a} data={data} extra={extra} onDone={onDone[a.id]} visible={showing} />
                  </Activity>
                </div>
              );
            })}
            {list && (
              <div hidden={!(here && place.view === BUILD)}>
                <Challenges real={t.real} list={list} done={chDone}
                  onToggle={(id, on) => updateCh(s => { if (on) s.add(id); else s.delete(id); return s; })}
                  passed={code.passed} onTry={i => labs.current[t.id].open(i)}>
                  <CodeLab ref={el => { labs.current[t.id] = el; }} title={"Code it here: " + t.title.toLowerCase()} challenges={list}
                    ids={list.map((_, i) => `${t.real.key}-${i}`)} store={code} visible={here && place.view === BUILD} />
                </Challenges>
              </div>
            )}
          </div>
        );
      })}
      <Pager prev={prev} next={next} />
    </Shell>

    <PrintSheet meta={meta} topics={topics} done={done} name={name} passed={code.passed} challenges={challenges} />
  </TipProvider>;
}

// A topic's first page: the idea, then what's in it and where to start
// (The pager below it starts the first activity.)
function TopicIntro({ topic, done, onGo, build }) {
  const n = topic.acts.filter(a => done.has(a.id)).length;
  return (
    <div className="intro">
      <p className="eyebrow">{topic.eyebrow}</p>
      <h2 id={"h-" + topic.id}>{topic.title}</h2>
      <p className="lead">{topic.lead}</p>
      {topic.reqs && <Reqs reqs={topic.reqs} open />}
      <div className="intro-list">
        <h3>In this topic <span>{n} of {topic.acts.length} done</span></h3>
        <ol>
          {topic.acts.map((a, i) => (
            <li key={a.id} className={done.has(a.id) ? "is-done" : ""}>
              <button type="button" onClick={() => onGo(a.id)}>
                <span className="nav-dot" aria-hidden="true">{done.has(a.id) ? "✓" : ""}</span>
                <span className="il-main"><b>{i + 1}. {a.title}</b><span>{a.brief}</span></span>
                <span className="il-status">{done.has(a.id) ? "Done" : "To do"}</span>
              </button>
            </li>
          ))}
          {build > 0 && (
            <li className="il-build">
              <button type="button" onClick={() => onGo(BUILD)}>
                <span className="nav-dot" aria-hidden="true" />
                <span className="il-main"><b>Build it</b><span>{build} challenges to code here and try on a real micro:bit.</span></span>
              </button>
            </li>
          )}
        </ol>
      </div>
    </div>
  );
}

// Scenario labs list the client's requirements, numbered R1, R2 … so activities can refer to them
function Reqs({ reqs, open }) {
  return (
    <details className={cx("reqs", open && "reqs-open")} open={open}>
      <summary>Client requirements (R1 to R{reqs.length})</summary>
      <ol>{reqs.map((r, i) => <li key={i}><b>R{i + 1}</b> {r}</li>)}</ol>
    </details>
  );
}

// Only visible when printing: every activity with its Done / Not done status.
function PrintSheet({ meta, topics, done, name, passed, challenges }) {
  const all = topics.flatMap(t => t.acts);
  const date = new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  return (
    <div className="print-sheet" aria-hidden="true">
      <h1>{meta.brand}: results</h1>
      <dl>
        <dt>Student</dt><dd>{name.trim() || "____________________"}</dd>
        <dt>Date</dt><dd>{date}</dd>
        <dt>Completed</dt><dd>{all.filter(a => done.has(a.id)).length} of {all.length} activities</dd>
        <dt>Code challenges</dt><dd>{passed.size} of {Object.values(challenges).flat().length} passed in the simulator</dd>
      </dl>
      {topics.map(t => (
        <div key={t.id}>
          <h2>{t.title}</h2>
          <table>
            <thead><tr><th>Activity</th><th>Title</th><th>Status</th></tr></thead>
            <tbody>{t.acts.map(a => <tr key={a.id}><td>{a.tag}</td><td>{a.title}</td><td>{done.has(a.id) ? "Done" : "Not done"}</td></tr>)}</tbody>
          </table>
        </div>
      ))}
    </div>
  );
}
