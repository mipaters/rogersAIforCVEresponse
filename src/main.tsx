import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { personas, PRODUCT, TAGLINE, FOOTER, steps } from "./data/scenario";
import { TourProvider, useTour } from "./components/Tour";
import { Badge } from "./components/Panels";
import { TileBoard, Presenter, Finale } from "./components/Walkthrough";
import { Landing, Today, ScenarioPage, KpiPage, AgentsPage, ArchitecturePage, RoadmapPage, WhatWeHeard } from "./components/Pages";
import "./styles.css";

const navItems = [
  { id: "walkthrough", label: "Executive Walkthrough", href: "#/walkthrough", start: true },
  { id: "today", label: "Today vs AI-Assisted", href: "#/today" },
  { id: "scenario", label: "Scenario Walkthrough", href: "#/scenario/1" },
  { id: "kpi", label: "KPI Dashboard", href: "#/kpi" },
  { id: "agents", label: "Agent Catalogue", href: "#/agents" },
  { id: "architecture", label: "Reference Architecture", href: "#/architecture" },
  { id: "roadmap", label: "Roadmap", href: "#/roadmap" },
  { id: "heard", label: "What we heard", href: "#/heard" },
];

const go = (h: string) => { window.location.hash = h; };

function App() {
  const [hash, setHash] = useState(window.location.hash || "#/");
  const [persona, setPersona] = useState("ciso");
  const [visited, setVisited] = useState<Set<number>>(new Set());
  const [current, setCurrent] = useState(0);
  const tour = useTour();

  useEffect(() => {
    const f = () => { setHash(window.location.hash || "#/"); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);

  const [page = "", arg = ""] = hash.replace(/^#\/?/, "").split("/");
  const n = parseInt(arg, 10);
  const presenting = page === "walkthrough" && n >= 0 && n < steps.length;
  const p = personas.find((x) => x.id === persona)!;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (tour.active || e.key.toLowerCase() !== "g" || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement;
      if (["INPUT", "SELECT", "TEXTAREA"].includes(t.tagName)) return;
      go("#/walkthrough");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tour.active]);

  let view: React.ReactNode;
  switch (page) {
    case "walkthrough":
      view = presenting
        ? <Presenter n={n} go={go} onVisit={(m) => { setCurrent(m); setVisited((v) => new Set(v).add(m)); }} />
        : <TileBoard current={current} visited={visited} />;
      break;
    case "finale": view = <Finale go={go} />; break;
    case "today": view = <Today />; break;
    case "scenario": view = <ScenarioPage n={n || 1} go={go} />; break;
    case "kpi": view = <KpiPage />; break;
    case "agents": view = <AgentsPage />; break;
    case "architecture": view = <ArchitecturePage />; break;
    case "roadmap": view = <RoadmapPage />; break;
    case "heard": view = <WhatWeHeard />; break;
    default: view = <Landing go={go} />;
  }

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <div className="brand">
          <a href="#/" className="wordmark" aria-label="Rogers NetShield AI home">ROGERS</a>
          <div><div className="product">{PRODUCT}{presenting && <span className="chip present"> Presenter mode</span>}</div><div className="subtitle">{TAGLINE}</div></div>
        </div>
        <div className="persona" data-tour-id="persona-switcher">
          <label>Persona <select value={persona} onChange={(e) => setPersona(e.target.value)}>
            {personas.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
          <Badge />
        </div>
        <p className="focus">{p.focus}</p>
        {!presenting && <button className="btn ghost light" onClick={tour.tourPage}>Tour this page</button>}
        {!presenting && (
          <nav aria-label="Main" data-tour-id="nav">
            {navItems.map((i) => (
              <a key={i.id} href={i.href} className={`${page === i.id ? "active" : ""} ${i.start ? "start" : ""}`} aria-current={page === i.id ? "page" : undefined}>
                {i.label}{i.start && <span className="pill">Start here</span>}
              </a>
            ))}
          </nav>
        )}
      </header>
      <main id="main" className={presenting ? "wide" : ""}>{view}</main>
      <footer>{FOOTER}</footer>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<TourProvider><App /></TourProvider>);
