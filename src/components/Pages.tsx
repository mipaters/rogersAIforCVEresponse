import { useState } from "react";
import { steps, lanes, roadmap, roadmapNote, architecture, heard, Step, HERO, TAGLINE, CORE } from "../data/scenario";
import { Panel, KpiCards, Burndown, DomainSplit, AgentCards, Architecture, RaceBar } from "./Panels";
import { Narrative } from "./Walkthrough";

export function Landing({ go }: { go: (h: string) => void }) {
  return (
    <div>
      <section className="hero" data-tour-id="hero">
        <h1>{TAGLINE}</h1>
        <p className="hero-sub">{HERO}</p>
        <p className="core-line light">{CORE}</p>
        <div className="row">
          <button className="btn primary large" onClick={() => go("#/walkthrough/0")}>Start the CISO walkthrough (12 min)</button>
          <button className="btn ghost large light" onClick={() => go("#/today")}>Explore the demo freely</button>
        </div>
      </section>
      <WhatWeHeard />
    </div>
  );
}

export function WhatWeHeard() {
  return (
    <section className="card">
      <h2>What we heard (to validate)</h2>
      <p className="muted">Generic telco pain points, offered as hypotheses.</p>
      <ul className="heard">{heard.map((h) => <li key={h}>{h} <span className="badge">validate with Rogers</span></li>)}</ul>
    </section>
  );
}

export function Today() {
  return (
    <div>
      <h2>Today vs AI-assisted</h2>
      <p className="muted">The biggest delays today are finding what's exposed and coordinating vendor-managed elements. <span className="badge">Illustrative – to be validated</span></p>
      <div className="swim">
        <div className="lane-row"><div />
          <div className="lane-head" data-tour-id="swimlane-today">Today · manual</div>
          <div className="lane-head ai" data-tour-id="swimlane-ai">AI-assisted · agent per stage + human checkpoints</div></div>
        {lanes.map((l) => (
          <div className={`lane-row ${l.big ? "big" : ""}`} key={l.stage}>
            <div className="stage">{l.stage}{l.big && <span className="chip red">Biggest delay today</span>}</div>
            <div className="lane">{l.today}</div>
            <div className="lane ai">{l.ai}<small>{l.delay}</small></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ScenarioPage({ n, go }: { n: number; go: (h: string) => void }) {
  const step: Step = steps[Math.min(Math.max(n, 0), steps.length - 1)];
  return (
    <div>
      <h2>Scenario Walkthrough – Operation Red Signal <span className="badge">Illustrative – to be validated</span></h2>
      <ol className="timeline" data-tour-id="scenario-timeline">
        {steps.map((s) => (
          <li key={s.n}><a href={`#/scenario/${s.n}`} className={s.n === step.n ? "cur" : ""} aria-current={s.n === step.n ? "step" : undefined}>
            <small>{s.time}</small><span>{s.n}. {s.title}</span></a></li>
        ))}
      </ol>
      {step.n > 0 && <RaceBar step={step} />}
      <div className="p-body explorer">
        <div className="p-demo"><Panel step={step} presenter /></div>
        <aside className="p-narr"><Narrative step={step} /></aside>
      </div>
      <button className="btn ghost" onClick={() => go(`#/walkthrough/${step.n}`)}>Present this step</button>
    </div>
  );
}

export function KpiPage() {
  return (
    <div><h2>KPI Dashboard</h2>
      <KpiCards />
      <div className="two-col"><Burndown /><DomainSplit /></div>
    </div>
  );
}

export function AgentsPage() {
  return <div><h2>Agent Catalogue</h2><p className="muted">Ten agents; each has a named human checkpoint and hard guardrails. <span className="badge">Illustrative – to be validated</span></p><AgentCards /></div>;
}

export function ArchitecturePage() {
  const [hl, setHl] = useState("arch-governance");
  return (
    <div><h2>Reference Architecture</h2>
      <p className="muted">Layered view. Governance is highlighted for the CISO. <span className="badge">Illustrative – to be validated</span></p>
      <div className="row">{architecture.map((l) => <button key={l.id} className={`btn ghost ${hl === l.id ? "sel" : ""}`} onClick={() => setHl(l.id)}>{l.name}</button>)}</div>
      <Architecture highlight={hl} />
    </div>
  );
}

export function RoadmapPage() {
  return (
    <div><h2>Roadmap – path to production</h2>
      <div className="phases" data-tour-id="roadmap-phases">
        {roadmap.map((r) => <div className="card phase" key={r.phase}><span className="chip red">{r.phase}</span><h3>{r.name}</h3><p>{r.detail}</p>{r.extra && <p className="note attack-first"><b>Attack yourself first.</b> {r.extra}</p>}</div>)}
      </div>
      <p className="note">{roadmapNote}</p>
      <span className="badge">Illustrative – to be validated</span>
    </div>
  );
}
