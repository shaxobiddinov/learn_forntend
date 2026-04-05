import { useState, useEffect } from "react";

const DATA = {
  sections: [
    {
      id: "js", label: "JavaScript", color: "#f7df1e", textColor: "#000", icon: "JS",
      phases: [
        {
          id: "js1", title: "Asoslar", duration: "1–4 hafta",
          resource: "javascript.info", resourceUrl: "https://javascript.info",
          project: "Todo App — HTML + JS + localStorage",
          topics: [
            { id: "js1_1", name: "Variables — var, let, const farqi", week: "1-kun" },
            { id: "js1_2", name: "Data types — string, number, boolean, null, undefined", week: "1-kun" },
            { id: "js1_3", name: "Operators — arithmetic, comparison, logical", week: "1-kun" },
            { id: "js1_4", name: "Conditionals — if/else, switch, ternary", week: "1-kun" },
            { id: "js1_5", name: "Loops — for, while, for...of, for...in", week: "2-kun" },
            { id: "js1_6", name: "Functions — declaration, expression, arrow", week: "2-kun" },
            { id: "js1_7", name: "Scope — global, local, block", week: "1-kun" },
            { id: "js1_8", name: "Hoisting — var va function hoisting", week: "1-kun" },
            { id: "js1_9", name: "Arrays — yaratish, asosiy metodlar", week: "2-kun" },
            { id: "js1_10", name: "Array — push, pop, shift, splice, slice", week: "1-kun" },
            { id: "js1_11", name: "Array — map, filter, reduce, find, some, every", week: "3-kun" },
            { id: "js1_12", name: "Objects — yaratish, xossalar, metodlar", week: "2-kun" },
            { id: "js1_13", name: "Destructuring — array va object", week: "1-kun" },
            { id: "js1_14", name: "Spread va Rest operator (...)", week: "1-kun" },
            { id: "js1_15", name: "Template literals — backtick, ${ }", week: "1-kun" },
            { id: "js1_16", name: "Nullish coalescing (??) va Optional chaining (?.)", week: "1-kun" },
          ],
        },
        {
          id: "js2", title: "DOM va Events", duration: "5–6 hafta",
          resource: "javascript.info/dom", resourceUrl: "https://javascript.info/document",
          project: "Interaktiv forma — validatsiya + DOM",
          topics: [
            { id: "js2_1", name: "DOM nima? Document Object Model", week: "1-kun" },
            { id: "js2_2", name: "querySelector, querySelectorAll", week: "1-kun" },
            { id: "js2_3", name: "getElementById, getElementsByClassName", week: "1-kun" },
            { id: "js2_4", name: "DOM o'zgartirish — innerHTML, textContent", week: "1-kun" },
            { id: "js2_5", name: "Style va classList — add, remove, toggle", week: "1-kun" },
            { id: "js2_6", name: "DOM element yaratish va o'chirish", week: "2-kun" },
            { id: "js2_7", name: "Events — click, input, submit, keydown", week: "1-kun" },
            { id: "js2_8", name: "addEventListener va removeEventListener", week: "1-kun" },
            { id: "js2_9", name: "Event object — target, preventDefault", week: "1-kun" },
            { id: "js2_10", name: "Event bubbling, capturing, delegation", week: "2-kun" },
            { id: "js2_11", name: "LocalStorage va SessionStorage", week: "1-kun" },
            { id: "js2_12", name: "JSON — stringify va parse", week: "1-kun" },
          ],
        },
        {
          id: "js3", title: "Async va ES6+", duration: "7–10 hafta",
          resource: "javascript.info/async", resourceUrl: "https://javascript.info/async",
          project: "Weather App — fetch API + async/await",
          topics: [
            { id: "js3_1", name: "Callback functions — nima va nima uchun", week: "1-kun" },
            { id: "js3_2", name: "Callback hell muammosi", week: "1-kun" },
            { id: "js3_3", name: "Promise — resolve, reject, then, catch", week: "2-kun" },
            { id: "js3_4", name: "Promise.all, Promise.race, Promise.allSettled", week: "2-kun" },
            { id: "js3_5", name: "async/await — sintaksis va ishlatish", week: "2-kun" },
            { id: "js3_6", name: "try/catch/finally — xatoliklarni ushlash", week: "1-kun" },
            { id: "js3_7", name: "fetch API — GET, POST, PUT, DELETE", week: "2-kun" },
            { id: "js3_8", name: "Event Loop — Call Stack, Task Queue, Microtask", week: "3-kun" },
            { id: "js3_9", name: "Closure — ta'rif va misollar", week: "2-kun" },
            { id: "js3_10", name: "this kalit so'zi — qoidalar", week: "2-kun" },
            { id: "js3_11", name: "call, apply, bind metodlari", week: "2-kun" },
            { id: "js3_12", name: "ES6 Modules — import, export", week: "1-kun" },
            { id: "js3_13", name: "Class — constructor, extends, super", week: "2-kun" },
            { id: "js3_14", name: "Prototype va Prototype chain", week: "2-kun" },
            { id: "js3_15", name: "Iterators va Generator functions", week: "2-kun" },
            { id: "js3_16", name: "Symbol, WeakMap, WeakSet", week: "2-kun" },
            { id: "js3_17", name: "Debounce va Throttle — amaliy ishlatish", week: "2-kun" },
            { id: "js3_18", name: "Regular Expressions — regex asoslari", week: "3-kun" },
            { id: "js3_19", name: "Design Patterns — Module, Observer, Factory", week: "3-kun" },
          ],
        },
      ],
    },
    {
      id: "react", label: "React", color: "#61dafb", textColor: "#000", icon: "⚛",
      phases: [
        {
          id: "r1", title: "Asoslar", duration: "1–3 hafta",
          resource: "react.dev", resourceUrl: "https://react.dev",
          project: "Counter + Todo App — React bilan",
          topics: [
            { id: "r1_1", name: "React nima? Virtual DOM tushunchasi", week: "1-kun" },
            { id: "r1_2", name: "Vite bilan React loyiha yaratish", week: "1-kun" },
            { id: "r1_3", name: "JSX — JavaScript + HTML sintaksis", week: "1-kun" },
            { id: "r1_4", name: "Components — function components", week: "1-kun" },
            { id: "r1_5", name: "Props — ma'lumot uzatish", week: "1-kun" },
            { id: "r1_6", name: "Children prop va default props", week: "1-kun" },
            { id: "r1_7", name: "Conditional rendering — if, &&, ternary", week: "1-kun" },
            { id: "r1_8", name: "Lists va key prop", week: "1-kun" },
            { id: "r1_9", name: "Events — onClick, onChange, onSubmit", week: "1-kun" },
            { id: "r1_10", name: "useState — state yaratish va o'zgartirish", week: "2-kun" },
            { id: "r1_11", name: "Forms — controlled inputs", week: "2-kun" },
            { id: "r1_12", name: "Lifting state up", week: "2-kun" },
          ],
        },
        {
          id: "r2", title: "Hooks chuqur", duration: "4–7 hafta",
          resource: "react.dev/reference", resourceUrl: "https://react.dev/reference/react",
          project: "GitHub Users qidirish — API + Hooks",
          topics: [
            { id: "r2_1", name: "useEffect — lifecycle o'rnini oldi", week: "2-kun" },
            { id: "r2_2", name: "useEffect dependency array — [], [dep], yo'q", week: "2-kun" },
            { id: "r2_3", name: "useEffect cleanup function", week: "1-kun" },
            { id: "r2_4", name: "useRef — DOM ga murojaat va qiymat saqlash", week: "2-kun" },
            { id: "r2_5", name: "useMemo — qimmat hisoblash cache", week: "2-kun" },
            { id: "r2_6", name: "useCallback — funksiya cache", week: "2-kun" },
            { id: "r2_7", name: "useReducer — murakkab state", week: "2-kun" },
            { id: "r2_8", name: "Context API — yaratish, Provider, useContext", week: "2-kun" },
            { id: "r2_9", name: "Custom Hooks — qoidalar va misollar", week: "3-kun" },
            { id: "r2_10", name: "useId, useLayoutEffect", week: "1-kun" },
          ],
        },
        {
          id: "r3", title: "Router va State Management", duration: "8–10 hafta",
          resource: "reactrouter.com", resourceUrl: "https://reactrouter.com",
          project: "Multi-page App — Router + Context",
          topics: [
            { id: "r3_1", name: "React Router v6 — BrowserRouter, Routes, Route", week: "1-kun" },
            { id: "r3_2", name: "useNavigate, useParams, useLocation", week: "1-kun" },
            { id: "r3_3", name: "useSearchParams — URL query string", week: "1-kun" },
            { id: "r3_4", name: "Nested Routes va Outlet", week: "1-kun" },
            { id: "r3_5", name: "Protected Routes — auth tekshirish", week: "2-kun" },
            { id: "r3_6", name: "Lazy loading — React.lazy + Suspense", week: "1-kun" },
            { id: "r3_7", name: "Error Boundary — xatoliklarni ushlash", week: "1-kun" },
            { id: "r3_8", name: "Redux Toolkit — store, slice, dispatch", week: "3-kun" },
            { id: "r3_9", name: "Redux Toolkit — createAsyncThunk", week: "2-kun" },
            { id: "r3_10", name: "TanStack Query — useQuery, useMutation", week: "3-kun" },
            { id: "r3_11", name: "Zustand — sodda state management", week: "2-kun" },
          ],
        },
        {
          id: "r4", title: "Professional", duration: "11–14 hafta",
          resource: "testing-library.com", resourceUrl: "https://testing-library.com",
          project: "Roommate Finder — to'liq qayta yozish",
          topics: [
            { id: "r4_1", name: "React.memo — komponent memoization", week: "1-kun" },
            { id: "r4_2", name: "Performance profiling — React DevTools", week: "1-kun" },
            { id: "r4_3", name: "Code splitting va bundle optimization", week: "2-kun" },
            { id: "r4_4", name: "Accessibility — aria, role, tabIndex", week: "2-kun" },
            { id: "r4_5", name: "Testing — Jest asoslari", week: "2-kun" },
            { id: "r4_6", name: "React Testing Library — render, screen, fireEvent", week: "3-kun" },
            { id: "r4_7", name: "Mocking — API va modullar", week: "2-kun" },
            { id: "r4_8", name: "Storybook — komponent dokumentatsiya", week: "2-kun" },
            { id: "r4_9", name: "CSS Modules va Styled Components", week: "2-kun" },
            { id: "r4_10", name: "Framer Motion — animatsiya", week: "2-kun" },
          ],
        },
      ],
    },
    {
      id: "ts", label: "TypeScript", color: "#3178c6", textColor: "#fff", icon: "TS",
      phases: [
        {
          id: "ts1", title: "Asoslar", duration: "1–2 hafta",
          resource: "typescriptlang.org", resourceUrl: "https://www.typescriptlang.org/docs",
          project: "JS loyihani TS ga o'tkazish",
          topics: [
            { id: "ts1_1", name: "TypeScript nima? Nima uchun kerak?", week: "1-kun" },
            { id: "ts1_2", name: "TS o'rnatish — tsc, tsconfig.json", week: "1-kun" },
            { id: "ts1_3", name: "Asosiy types — string, number, boolean", week: "1-kun" },
            { id: "ts1_4", name: "Array va Tuple types", week: "1-kun" },
            { id: "ts1_5", name: "any, unknown, never, void", week: "1-kun" },
            { id: "ts1_6", name: "Type annotation — o'zgaruvchi va funksiya", week: "1-kun" },
            { id: "ts1_7", name: "Type inference — avtomatik aniqlash", week: "1-kun" },
            { id: "ts1_8", name: "Union types — string | number", week: "1-kun" },
            { id: "ts1_9", name: "Intersection types — A & B", week: "1-kun" },
            { id: "ts1_10", name: "Literal types — 'active' | 'sold'", week: "1-kun" },
            { id: "ts1_11", name: "Type alias — type UserRole = ...", week: "1-kun" },
            { id: "ts1_12", name: "Interface — ob'ekt shakli", week: "1-kun" },
            { id: "ts1_13", name: "Interface vs Type alias farqi", week: "1-kun" },
            { id: "ts1_14", name: "Optional (?) va readonly xossalar", week: "1-kun" },
          ],
        },
        {
          id: "ts2", title: "Chuqur", duration: "3–5 hafta",
          resource: "totaltypescript.com", resourceUrl: "https://www.totaltypescript.com",
          project: "Full API client — TS + fetch",
          topics: [
            { id: "ts2_1", name: "Generics — T, Array<T>, Promise<T>", week: "3-kun" },
            { id: "ts2_2", name: "Generic constraints — extends", week: "2-kun" },
            { id: "ts2_3", name: "Enums — const enum va regular enum", week: "1-kun" },
            { id: "ts2_4", name: "Type narrowing — typeof, instanceof", week: "2-kun" },
            { id: "ts2_5", name: "Type guards — is operator", week: "1-kun" },
            { id: "ts2_6", name: "Utility types — Partial, Required, Pick, Omit", week: "2-kun" },
            { id: "ts2_7", name: "Utility types — Record, ReturnType, Parameters", week: "2-kun" },
            { id: "ts2_8", name: "Mapped types", week: "2-kun" },
            { id: "ts2_9", name: "Conditional types — T extends X ? Y : Z", week: "2-kun" },
            { id: "ts2_10", name: "Template literal types", week: "1-kun" },
            { id: "ts2_11", name: "Declaration merging", week: "1-kun" },
            { id: "ts2_12", name: "TS bilan fetch va API chaqirish", week: "2-kun" },
          ],
        },
        {
          id: "ts3", title: "React + TypeScript", duration: "6–8 hafta",
          resource: "react-typescript-cheatsheet", resourceUrl: "https://react-typescript-cheatsheet.netlify.app",
          project: "Roommate Finder — React + TypeScript",
          topics: [
            { id: "ts3_1", name: "React + TS — Props typing", week: "2-kun" },
            { id: "ts3_2", name: "FC<Props> vs function Component", week: "1-kun" },
            { id: "ts3_3", name: "useState bilan type — useState<Type>()", week: "1-kun" },
            { id: "ts3_4", name: "useRef bilan type — useRef<HTMLElement>()", week: "1-kun" },
            { id: "ts3_5", name: "Event types — React.ChangeEvent, MouseEvent", week: "2-kun" },
            { id: "ts3_6", name: "Generic Components yaratish", week: "2-kun" },
            { id: "ts3_7", name: "Context API + TypeScript", week: "2-kun" },
            { id: "ts3_8", name: "Custom Hooks + TypeScript", week: "2-kun" },
            { id: "ts3_9", name: "Zod — runtime validation + TS", week: "2-kun" },
            { id: "ts3_10", name: "TanStack Query + TypeScript", week: "2-kun" },
            { id: "ts3_11", name: "Redux Toolkit + TypeScript", week: "2-kun" },
            { id: "ts3_12", name: "Next.js + TypeScript", week: "3-kun" },
          ],
        },
      ],
    },
  ],
};

const STORAGE_KEY = "learn_roadmap_v3";
const allTopics = DATA.sections.flatMap(s => s.phases.flatMap(p => p.topics));
const totalCount = allTopics.length;

export default function LearnApp() {
  const [done, setDone] = useState({});
  const [loaded, setLoaded] = useState(false);
  const [activeSection, setActiveSection] = useState("js");
  const [expandedPhases, setExpandedPhases] = useState({});

  useEffect(() => {
    try {
      const result = localStorage.getItem(STORAGE_KEY);
      if (result) setDone(JSON.parse(result));
    } catch { }
    finally {
      setLoaded(true);
    }
  }, []);

  const saveDone = (newDone) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newDone));
    } catch { }
  };

  const toggle = (id) => {
    const next = { ...done, [id]: !done[id] };
    setDone(next);
    saveDone(next);
  };

  const togglePhase = (id) => setExpandedPhases(p => ({ ...p, [id]: !p[id] }));

  const reset = async () => {
    if (window.confirm("Barcha progressni tozalaysizmi?")) {
      setDone({});
      localStorage.removeItem(STORAGE_KEY); // ✅
    }
  };

  const doneCount = Object.values(done).filter(Boolean).length;
  const pct = Math.round((doneCount / totalCount) * 100);
  const section = DATA.sections.find(s => s.id === activeSection);

  const sectionStats = (s) => {
    const ids = s.phases.flatMap(p => p.topics.map(t => t.id));
    const d = ids.filter(id => done[id]).length;
    return { pct: Math.round((d / ids.length) * 100) };
  };

  if (!loaded) return (
    <div style={{ minHeight: "100vh", background: "#09090f", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ color: "#6b6b8a", fontFamily: "monospace", fontSize: 14 }}>Yuklanmoqda...</div>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#09090f", color: "#f0f0f8", fontFamily: "sans-serif" }}>
      <div style={{ borderBottom: "1px solid #1e1e2e", padding: "0 24px", position: "sticky", top: 0, background: "#09090f", zIndex: 50 }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "14px 0 10px" }}>
            <div style={{ flex: 1, height: 4, background: "#1e1e2e", borderRadius: 2, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${pct}%`, background: "linear-gradient(90deg,#f7df1e,#61dafb,#3178c6)", borderRadius: 2, transition: "width 0.4s" }} />
            </div>
            <span style={{ fontFamily: "monospace", fontSize: 12, color: "#6b6b8a", minWidth: 80, textAlign: "right" }}>{doneCount}/{totalCount} — {pct}%</span>
            <button onClick={reset} style={{ background: "none", border: "1px solid #2a2a3a", color: "#6b6b8a", fontFamily: "monospace", fontSize: 11, padding: "4px 12px", borderRadius: 6, cursor: "pointer" }}>↺ reset</button>
          </div>
          <div style={{ display: "flex", gap: 4 }}>
            {DATA.sections.map(s => {
              const st = sectionStats(s);
              const active = activeSection === s.id;
              return (
                <button key={s.id} onClick={() => setActiveSection(s.id)}
                  style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 18px", background: "none", border: "none", cursor: "pointer", borderBottom: active ? `2px solid ${s.color}` : "2px solid transparent", color: active ? s.color : "#6b6b8a", transition: "all 0.2s", fontWeight: 700, fontSize: 14 }}>
                  <span style={{ background: s.color, color: s.textColor, fontSize: 10, fontWeight: 800, padding: "2px 7px", borderRadius: 4, fontFamily: "monospace" }}>{s.icon}</span>
                  {s.label}
                  <span style={{ fontFamily: "monospace", fontSize: 11, color: active ? s.color : "#3a3a5a" }}>{st.pct}%</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 24px 80px" }}>
        {section.phases.map((phase, pi) => {
          const phaseIds = phase.topics.map(t => t.id);
          const phaseDone = phaseIds.filter(id => done[id]).length;
          const phasePct = Math.round((phaseDone / phaseIds.length) * 100);
          const expanded = expandedPhases[phase.id] !== false;
          return (
            <div key={phase.id} style={{ marginBottom: 20, border: "1px solid #1e1e2e", borderRadius: 16, overflow: "hidden", background: "#0e0e18" }}>
              <div onClick={() => togglePhase(phase.id)} style={{ display: "flex", alignItems: "center", gap: 16, padding: "18px 20px", cursor: "pointer", userSelect: "none" }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: `${section.color}18`, border: `1px solid ${section.color}40`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 13, color: section.color, flexShrink: 0 }}>{pi + 1}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, color: "#f0f0f8" }}>{phase.title}</div>
                  <div style={{ fontSize: 12, color: "#6b6b8a", marginTop: 2, fontFamily: "monospace" }}>{phase.duration}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
                  <div style={{ width: 80, height: 5, background: "#1e1e2e", borderRadius: 3, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${phasePct}%`, background: section.color, borderRadius: 3, transition: "width 0.3s" }} />
                  </div>
                  <span style={{ fontFamily: "monospace", fontSize: 12, color: phasePct === 100 ? "#22c55e" : section.color, minWidth: 36, textAlign: "right", fontWeight: 700 }}>{phasePct}%</span>
                  <span style={{ fontSize: 16, color: "#3a3a5a", display: "block", transform: expanded ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>▾</span>
                </div>
              </div>
              {expanded && (
                <div style={{ padding: "0 16px 16px" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 6, marginBottom: 12 }}>
                    {phase.topics.map(topic => {
                      const isDone = !!done[topic.id];
                      return (
                        <div key={topic.id} onClick={() => toggle(topic.id)}
                          style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "10px 12px", borderRadius: 10, cursor: "pointer", userSelect: "none", background: isDone ? `${section.color}0d` : "#13131f", border: `1px solid ${isDone ? section.color + "50" : "#1e1e2e"}`, transition: "all 0.15s" }}>
                          <div style={{ width: 18, height: 18, borderRadius: 5, flexShrink: 0, marginTop: 1, display: "flex", alignItems: "center", justifyContent: "center", background: isDone ? section.color : "transparent", border: `1.5px solid ${isDone ? section.color : "#3a3a5a"}`, transition: "all 0.15s" }}>
                            {isDone && <svg width="10" height="10" viewBox="0 0 10 10"><polyline points="1.5,5 4,7.5 8.5,2" stroke={section.textColor} strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 13, fontWeight: 600, color: isDone ? "#6b6b8a" : "#d0d0e8", textDecoration: isDone ? "line-through" : "none", lineHeight: 1.4 }}>{topic.name}</div>
                            <div style={{ fontSize: 11, color: "#3a3a5a", marginTop: 3, fontFamily: "monospace" }}>{topic.week}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <div style={{ flex: 1, minWidth: 200, display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", background: "#13131f", borderRadius: 10, border: "1px dashed #2a2a3a" }}>
                      <span style={{ fontSize: 14 }}>🚀</span>
                      <div>
                        <div style={{ fontSize: 10, color: "#3a3a5a", fontFamily: "monospace", marginBottom: 2 }}>LOYIHA</div>
                        <div style={{ fontSize: 13, fontWeight: 600, color: "#d0d0e8" }}>{phase.project}</div>
                      </div>
                    </div>
                    <a href={phase.resourceUrl} target="_blank" rel="noreferrer"
                      style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 16px", background: "#13131f", borderRadius: 10, border: `1px solid ${section.color}30`, textDecoration: "none", color: section.color, fontSize: 13, fontWeight: 700, fontFamily: "monospace", whiteSpace: "nowrap" }}>
                      ↗ {phase.resource}
                    </a>
                  </div>
                </div>
              )}
            </div>
          );
        })}
        {pct === 100 && (
          <div style={{ textAlign: "center", padding: "40px 20px", background: "#0e1a0e", border: "1px solid #22c55e40", borderRadius: 16 }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🏆</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: "#22c55e" }}>Tabriklaymiz!</div>
            <div style={{ color: "#6b6b8a", marginTop: 8, fontSize: 14 }}>JS + React + TypeScript — 100% tugallandi</div>
          </div>
        )}
      </div>
    </div>
  );
}