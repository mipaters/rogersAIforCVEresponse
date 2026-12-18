import { useEffect, useRef, useState } from "react";
import { steps, kpis, Step, FOOTER, FINALE, FINALE_NOTE, CORE } from "../data/scenario";
import { Console, Counter, Panel, TeamsCard, KpiCards, RaceBar } from "./Panels";
import { useTour } from "./Tour";

export const stepHash = (s: Step) => (s.route === "scenario" ? `#/scenario/${s.n}` : `#/${s.route}`);

export function Narrative({ step, onApprove }: { step: Step; onApprove?: () => void }) {
  const k = kpis.find((x) => x.id === step.kpi)!;
  return (
    <div className="narr" data-tour-id="presenter-narrative">
      <section><h4>What's happening</h4><p>{step.what}</p></section>
      <section><h4>What the AI did</h4><Console key={step.n} lines={step.console} tourId="console" /></section>
      <section><h4>Your decision</h4><TeamsCard step={step} onApprove={onApprove} tourId="checkpoint" /></section>
      <section><h4>Why it matters to the CISO</h4><p className="why">{step.why}</p></section>
      <section className="ticker" data-tour-id="kpi-ticker">
        <h4>KPI moved: {k.label}</h4>
        <div className="tick"><span className="muted">{k.today} (illustrative) →</span> <Counter key={step.n} from={k.from} to={k.to} unit={k.unit} k={String(step.n)} />
          <span className="muted"> AI-assisted: {k.ai}</span></div>
      </section>
    </div>
  );
}

export function TileBoard({ current, visited }: { current: number; visited: Set<number> }) {
  return (
    <div>
      <h2>Executive Walkthrough – “Operation Red Signal”</h2>
      <p className="core-line">{CORE}</p>
      <p className="muted">{steps.length} steps in story order. Click a tile to present it. Press <kbd>G</kbd> any time to return here. <span className="badge">Illustrative – to be validated</span></p>
      <div className="tiles" data-tour-id="tile-board">
        {steps.map((s) => {
          const status = s.n === current ? "current" : visited.has(s.n) ? "done" : "todo";
          return (
            <a key={s.n} className={`tile ${status} ${s.n === 0 ? "reality-tile" : ""}`} href={`#/walkthrough/${s.n}`}>
              <div className="tile-top"><span className="num">{s.n}</span><span className="chip">{s.time}</span>
                <span className={`dot ${status}`} role="img" aria-label={status === "todo" ? "not started" : status} /></div>
              <div className="icon" aria-hidden>{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.soWhat}</p>
              <span className="chip agent-chip">{s.agent}</span>
            </a>
          );
        })}
        <a className="tile final" href="#/roadmap"><div className="icon" aria-hidden>🚀</div><h3>Path to production</h3>
          <p>30-day POC, then phased rollout.</p><span className="chip agent-chip">Roadmap</span></a>
      </div>
    </div>
  );
}

export function Presenter({ n, go, onVisit }: { n: number; go: (h: string) => void; onVisit: (n: number) => void }) {
  const step = steps[n];
  const tour = useTour();
  const [notes, setNotes] = useState(false);
  const [auto, setAuto] = useState(false);
  const [hover, setHover] = useState(false);
  const ref = useRef({ n, notes, auto });
  ref.current = { n, notes, auto };

  const to = (m: number) => go(m >= steps.length ? "#/finale" : m < 0 ? "#/walkthrough" : `#/walkthrough/${m}`);

  useEffect(() => onVisit(n), [n]);

  useEffect(() => {
    if (!auto || hover || tour.active) return;
    const t = setTimeout(() => to(n + 1), 8000);
    return () => clearTimeout(t);
  }, [auto, hover, n, tour.active]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (tour.active || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "SELECT" || t.tagName === "TEXTAREA") return;
      const k = e.key.toLowerCase();
      if (k === "arrowright") to(ref.current.n + 1);
      else if (k === "arrowleft") to(ref.current.n - 1);
      else if (k === "n") setNotes((v) => !v);
      else if (k === "a") setAuto((v) => !v);
      else if (k === "escape") go("#/walkthrough");
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tour.active]);

  const show = () => {
    go(stepHash(step));
    setTimeout(() => tour.start(step.spotlights, { backLabel: "Back to walkthrough", onBack: () => go(`#/walkthrough/${n}`) }), 700);
  };

  return (
    <div className="presenter" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="p-top">
        <a className="btn ghost" href="#/walkthrough">▦ Tiles (G)</a>
        <ol className="progress" aria-label="Walkthrough progress">
          {steps.map((s) => (
            <li key={s.n}><a href={`#/walkthrough/${s.n}`} aria-label={`Step ${s.n}: ${s.title}`} aria-current={s.n === n ? "step" : undefined}
              className={s.n === n ? "cur" : s.n < n ? "past" : ""} title={`${s.n}. ${s.title}`} /></li>
          ))}
        </ol>
        <span className="clock" data-tour-id="scenario-clock">⏱ 06:12 ET → <b>{step.time}</b></span>
      </div>
      <div className="p-head">
        <h2><span className="num">{n}</span> {step.title}</h2>
        <span className="chip agent-chip">{step.agent}</span>
        <span className="muted">Step {n} of {steps.length - 1} · {step.artifact}</span>
      </div>
      {step.n > 0 && <RaceBar step={step} />}
      <div className="p-body">
        <div className="p-demo"><Panel step={step} presenter /></div>
        <aside className="p-narr"><Narrative step={step} onApprove={() => setTimeout(() => to(n + 1), 600)} /></aside>
      </div>
      {notes && (
        <div className="notes" role="region" aria-label="Speaker notes">
          <h4>Speaker notes</h4>
          <ul>{step.notes.map((x) => <li key={x}>{x}</li>)}</ul>
          <p><b>Likely CISO question:</b> “{step.question.q}”<br /><b>Suggested answer:</b> {step.question.a}</p>
        </div>
      )}
      <div className="p-foot">
        <button className="btn ghost" onClick={() => to(n - 1)}>← Prev</button>
        <button className="btn dark" onClick={show}>Show me in the demo</button>
        <button className="btn ghost" onClick={() => setNotes(!notes)} aria-pressed={notes}>Notes (N)</button>
        <button className="btn ghost" onClick={() => setAuto(!auto)} aria-pressed={auto}>{auto ? "⏸ Auto-play on" : "▶ Auto-play (A)"}</button>
        <button className="btn primary" onClick={() => to(n + 1)}>{n === steps.length - 1 ? "Finish →" : "Next →"}</button>
      </div>
    </div>
  );
}

export function Finale({ go }: { go: (h: string) => void }) {
  const checkpoints = steps.filter((s) => s.decision.checkpoint);
  const [notes, setNotes] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "n" && !e.metaKey && !e.ctrlKey && !e.altKey) setNotes((v) => !v);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <div className="finale">
      <h2>{FINALE}</h2>
      {notes && <div className="notes" role="region" aria-label="Speaker notes"><h4>Speaker notes</h4><p>{FINALE_NOTE}</p></div>}
      <KpiCards />
      <section className="card"><h3>{checkpoints.length} human checkpoints</h3>
        <ol>{checkpoints.map((s) => <li key={s.n}><b>{s.decision.approver}</b> – {s.decision.title} <span className="muted">(step {s.n})</span></li>)}</ol>
      </section>
      <div className="row">
        <button className="btn primary" onClick={() => go("#/walkthrough/0")}>Replay walkthrough</button>
        <button className="btn dark" onClick={() => go("#/architecture")}>Explore the architecture</button>
        <button className="btn ghost" onClick={() => go("#/walkthrough")}>Tile board</button>
      </div>
      <p className="muted">{FOOTER}</p>
    </div>
  );
}
