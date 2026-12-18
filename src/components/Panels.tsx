import { useEffect, useState } from "react";
import {
  agents, architecture, burndown, controls, domainBurn, estate, evidenceItems, kpis, labResults,
  CVE, riskRows, rolloutWaves, steps, Step, PanelKey, threatIntel, threatClose, CORE, peripherals,
  raceAttacker, raceDefender, BREAKOUT_T,
} from "../data/scenario";

export const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export const Badge = ({ text = "Illustrative – to be validated" }: { text?: string }) => (
  <span className="badge" data-tour-id="illustrative-badge">{text}</span>
);
const Tag = ({ text = "Illustrative – to be validated" }: { text?: string }) => <span className="badge">{text}</span>;

export function Console({ lines, tourId }: { lines: string[]; tourId?: string }) {
  const [shown, setShown] = useState(reducedMotion() ? lines.length : 0);
  useEffect(() => {
    if (reducedMotion()) { setShown(lines.length); return; }
    setShown(0);
    const t = setInterval(() => setShown((s) => (s >= lines.length ? s : s + 1)), 650);
    return () => clearInterval(t);
  }, [lines]);
  return (
    <div className="console" data-tour-id={tourId} aria-live="polite">
      {lines.slice(0, shown).map((l, i) => (<div key={i}><span className="prompt">&gt;</span> {l}</div>))}
      {shown < lines.length && <span className="cursor">▌</span>}
    </div>
  );
}

export function Counter({ from, to, unit, k }: { from: number; to: number; unit: string; k: string }) {
  const [v, setV] = useState(reducedMotion() ? to : from);
  useEffect(() => {
    if (reducedMotion()) { setV(to); return; }
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1400);
      setV(from + (to - from) * p);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [k, from, to]);
  return <span className="counter">{Math.round(v).toLocaleString()} {unit}</span>;
}

export function Guardrails({ items }: { items: string[] }) {
  return <div className="chips" data-tour-id="guardrail-chips">{items.map((g) => <span className="chip guard" key={g}>🛡 {g}</span>)}</div>;
}

export function TeamsCard({ step, onApprove, tourId, preview }: { step: Step; onApprove?: () => void; tourId?: string; preview?: boolean }) {
  const d = step.decision;
  const [state, setState] = useState<"idle" | "approved" | "changes">("idle");
  useEffect(() => setState("idle"), [step.n]);
  return (
    <div className={`teams ${d.checkpoint ? "" : "info"}`} data-tour-id={tourId}>
      <div className="teams-head"><span>{d.checkpoint ? "👤 Human checkpoint" : "👤 Human oversight"}</span><span>Microsoft Teams</span></div>
      <h4>{d.title}</h4>
      <p>{d.body}</p>
      <p className="muted">Decision owner: {d.approver}</p>
      {state === "idle" ? (
        <div className="row">
          <button className="btn primary" onClick={() => { setState("approved"); onApprove?.(); }}>{d.checkpoint ? "Approve" : "Acknowledge"}</button>
          {d.checkpoint && <button className="btn ghost" onClick={() => setState("changes")}>Request changes</button>}
        </div>
      ) : (
        <p className="ok">{state === "approved" ? `✔ ${d.checkpoint ? "Approved" : "Acknowledged"} by ${d.approver}` : "↺ Changes requested – agent revises and resubmits"}
          {state === "changes" && !preview && <> <button className="btn ghost" onClick={() => setState("idle")}>Undo</button></>}
        </p>
      )}
    </div>
  );
}

const Box = ({ id, title, children }: { id: string; title: string; children: React.ReactNode }) => (
  <section className="card" data-tour-id={id}><h3>{title}</h3>{children}</section>
);

function Reality() {
  return (
    <section className="card reality" data-tour-id="reality-card">
      <span className="chip red">Public threat intelligence</span>
      <div className="anchor"><b>&lt; 3 hrs</b><span>to privileged access in some AI-automated intrusions</span></div>
      <ul>
        {threatIntel.map((t) => (
          <li key={t.text}>{t.text} <small className="src">Source: <a href={t.url} target="_blank" rel="noopener noreferrer">{t.src}</a></small></li>
        ))}
      </ul>
      <p className="closing">{threatClose}</p>
      <p className="core">{CORE}</p>
    </section>
  );
}

function Attack() {
  return (
    <Box id="attack-outcome" title="Agentic attack detected · T+0:50 to T+1:40">
      <p className="muted">Illustrative scenario – not a real event and not an indication that Rogers has been targeted.</p>
      <ul>
        <li>Rapid bursts of requests against management interfaces</li>
        <li>Fast retries of failed requests</li>
        <li>Automated reconnaissance across many elements at once</li>
      </ul>
      <div className="chips"><span className="chip red">19 elements: Exploitation in progress</span><span className="chip">Correlated with {CVE}</span></div>
      <div className="outcome">Attempts blocked; no compromise detected (illustrative).</div>
      <Guardrails items={agents.find((a) => a.name === "Threat Watch Agent")!.guardrails} /><Tag />
    </Box>
  );
}

function Doors() {
  return (
    <>
      <Box id="peripheral-systems" title="The overlooked doors – peripheral systems">
        <p><b>AI attackers go for the side doors. So does NetShield.</b></p>
        <ul className="periph">{peripherals.map((p) => <li key={p}><span className="chip periph-tag">peripheral</span> {p}</li>)}</ul>
        <Tag />
      </Box>
      <Exposure />
    </>
  );
}

export function RaceBar({ step }: { step: Step }) {
  const T = 210;
  const t = step.raceT;
  const pct = (m: number) => `${(Math.min(m, T) / T) * 100}%`;
  const aDone = raceAttacker.filter((m) => m.t <= t);
  const dDone = raceDefender.filter((m) => m.t <= t);
  const aNow = aDone.length ? aDone[aDone.length - 1] : null;
  const dNow = dDone.length ? dDone[dDone.length - 1] : null;
  const closed = t >= 90;
  const later = t > T;
  const aPos = later ? BREAKOUT_T : Math.min(t, BREAKOUT_T);
  return (
    <div className="race" data-tour-id="race-bar" role="group" aria-label="Attacker clock versus defender clock. Illustrative.">
      <div className="race-title"><b>The race: attacker clock vs defender clock</b> <span className="badge">Illustrative</span></div>
      <div className="race-grid">
        <div className="race-label">Attacker (AI agent) — illustrative</div>
        <div className="track att">
          <span className="breakout" style={{ left: pct(BREAKOUT_T) }}><i>Typical AI breakout: &lt; 3 hrs</i></span>
          {raceAttacker.map((m) => <span key={m.t} className={`ms ${m.t <= t ? "lit" : ""}`} style={{ left: pct(m.t) }} title={`T+${Math.floor(m.t / 60)}:${String(m.t % 60).padStart(2, "0")} ${m.label}`} />)}
          <span className="marker red" style={{ left: pct(aPos) }} aria-hidden>A</span>
        </div>
        <div className="race-now">{aNow ? `T+${Math.floor(aNow.t / 60)}:${String(aNow.t % 60).padStart(2, "0")} ${aNow.label}` : "Waiting for disclosure"}</div>
        <div className="race-label">Rogers NetShield AI + your team</div>
        <div className="track def">
          <span className="breakout" style={{ left: pct(BREAKOUT_T) }} />
          {raceDefender.map((m) => <span key={m.t} className={`ms ${m.t <= t ? "lit-g" : ""}`} style={{ left: pct(m.t) }} title={`T+${Math.floor(m.t / 60)}:${String(m.t % 60).padStart(2, "0")} ${m.label}`} />)}
          {closed && <span className="door" style={{ left: pct(90) }}>🔒 Door closed · 90 min ahead</span>}
          <span className="marker green" style={{ left: pct(t) }} aria-hidden>D</span>
        </div>
        <div className="race-now">{dNow ? `T+${Math.floor(dNow.t / 60)}:${String(dNow.t % 60).padStart(2, "0")} ${dNow.label}` : "T+0:00 CVE public"}{later && " · then lab, change and rollout over days →"}</div>
      </div>
    </div>
  );
}

function Alert({ step }: { step: Step }) {
  return (
    <Box id="alert-card" title="Critical advisory received · Monday 06:12 ET">
      <div className="alert">
        <div className="big">{CVE}</div>
        <div className="chips"><span className="chip red">CVSS 9.8</span><span className="chip red">CISA KEV</span><span className="chip">EPSS 0.94</span><span className="chip">Pre-auth RCE</span></div>
        <p>{step.what}</p>
        <p className="muted">Vulnerable OS runs on mobile transport/backhaul routers, cable aggregation routers in front of CMTS, fibre aggregation and OSS jump hosts. One CVE, both networks. <Tag /></p>
      </div>
    </Box>
  );
}

function Intake({ step }: { step: Step }) {
  return (
    <Box id="scenario-feed" title="Nine signals → one event">
      <div className="funnel">
        <div><b>6</b> feed items</div><div>+</div><div><b>3</b> scanner findings</div><div>→</div><div className="big-chip"><b>1</b> event</div>
      </div>
      <Console lines={step.console} />
      <Guardrails items={agents[0].guardrails} /><Tag />
    </Box>
  );
}

function Exposure() {
  const rows = [
    { l: "Wireless transport", v: estate.wireless, c: "#DA291C" },
    { l: "Wireline aggregation", v: estate.wireline, c: "#1F1F1F" },
    { l: "IT / OSS", v: estate.it, c: "#6b6b6b" },
  ];
  return (
    <Box id="exposure-map" title="Exposure map">
      <div className="stats">
        <div><b>{estate.scanned.toLocaleString()}</b>scanned</div>
        <div><b>{estate.vulnerable}</b>confirmed vulnerable</div>
        <div className="hot"><b>{estate.external}</b>externally reachable</div>
        <div><b>{estate.vendorManaged}</b>vendor-managed</div>
      </div>
      {rows.map((r) => (
        <div className="bar-row" key={r.l}><span>{r.l}</span>
          <div className="bar"><div style={{ width: `${(r.v / estate.vulnerable) * 100}%`, background: r.c }} /></div><b>{r.v}</b></div>
      ))}
      <p className="muted">CMDB gap: {estate.unknownOs} elements with unknown OS version flagged for live verification. <Tag /></p>
    </Box>
  );
}

function Brief({ step, presenter }: { step: Step; presenter?: boolean }) {
  return (
    <Box id="brief-card" title="CISO assessment brief">
      <div className="doc">
        <span className="chip ai">Generated by AI – verified against source</span>
        <h4>{CVE}: management-service RCE in network OS</h4>
        <ul>
          <li><b>What:</b> pre-auth remote code execution, CVSS 9.8, on CISA KEV, EPSS 0.94.</li>
          <li><b>Where:</b> {estate.vulnerable} elements – wireless transport {estate.wireless}, wireline aggregation {estate.wireline}, IT/OSS {estate.it}.</li>
          <li><b>How bad:</b> {estate.external} have externally reachable management interfaces; {estate.vendorManaged} are vendor-managed.</li>
          <li><b>What we're doing:</b> restricting management access on priority elements within 90 minutes; staged patching to follow.</li>
        </ul>
        <Tag />
      </div>
      {!presenter && <TeamsCard step={step} preview />}
    </Box>
  );
}

function Risk() {
  return (
    <Box id="risk-table" title="Contextual risk ranking – top 8 of 19 externally reachable">
      <div className="table-wrap">
        <table>
          <thead><tr><th>#</th><th>Element</th><th>Domain</th><th>Exposure</th><th>Services carried</th><th>Score</th></tr></thead>
          <tbody>{riskRows.map((r) => (
            <tr key={r.rank}><td>{r.rank}</td><td>{r.element}</td><td>{r.domain}</td><td>{r.exposure}</td><td>{r.carries}</td><td><b>{r.score}</b></td></tr>
          ))}</tbody>
        </table>
      </div>
      <p className="muted">Score = CVSS + EPSS + KEV + exposure + services carried (911, enterprise SLAs, cell-site density). <Tag /></p>
    </Box>
  );
}

function Split({ step, presenter }: { step: Step; presenter?: boolean }) {
  return (
    <Box id="split-plan" title="Own vs vendor-managed">
      <div className="two">
        <div className="mini"><h4>Rogers-owned · 216</h4><p>Remediation plan: lab-validate, change ticket, staged rollout.</p></div>
        <div className="mini"><h4>Vendor-managed · {estate.vendorManaged}</h4><p>Vendor ticket drafted; tracked against contract SLA.</p></div>
      </div>
      <div className="doc" data-tour-id="vendor-ticket">
        <span className="chip ai">Draft – not sent</span>
        <h4>Vendor ticket draft</h4>
        <p>Subject: {CVE} – request fixed release for managed elements<br />
          Fix version: [vendor fix version]<br />Contract SLA: [validate with Rogers]<br />Escalation path: [vendor PSIRT → account team → executive sponsor]</p>
      </div>
      {!presenter && <TeamsCard step={step} preview />}
      <Tag />
    </Box>
  );
}

function Controls() {
  return (
    <Box id="controls-list" title="Compensating controls">
      <ol className="steps-list">{controls.map((c) => <li key={c}>{c}</li>)}</ol>
      <div className="stats"><div className="hot"><b>19 → 0</b>externally exposed</div><div><b>T+1:15</b>approved</div><div><b>T+1:30</b>control live</div></div>
      <Tag />
    </Box>
  );
}

function Lab() {
  return (
    <Box id="lab-results" title="Lab validation results">
      <div className="table-wrap"><table><thead><tr><th>Configs tested</th><th>Result</th><th>Note</th></tr></thead>
        <tbody>{labResults.map((l) => (<tr key={l.config}><td>{l.config}</td><td><span className={`chip ${l.result === "Pass" ? "ok" : "red"}`}>{l.result}</span></td><td>{l.note}</td></tr>))}</tbody></table></div>
      <Guardrails items={["Lab-only", "Blocks promotion on failure"]} /><Tag />
    </Box>
  );
}

function Change({ step }: { step: Step }) {
  return (
    <Box id="change-card" title="Change package · ServiceNow">
      <div className="two">
        <div className="mini"><h4>Change tickets</h4><p>By region, linked to the CVE event.</p></div>
        <div className="mini"><h4>MOPs</h4><p>Step-by-step per element type.</p></div>
        <div className="mini"><h4>Rollback plans</h4><p>Tested in lab, attached to each ticket.</p></div>
        <div className="mini"><h4>Window plan</h4><p>Maintenance windows by region; canary first.</p></div>
      </div>
      <Guardrails items={agents.find((a) => a.name === "Change Agent")!.guardrails} />
      <p className="muted">{step.decision.body} <Tag /></p>
    </Box>
  );
}

function Rollout() {
  return (
    <Box id="rollout-waves" title="Staged rollout">
      {rolloutWaves.map((w) => (
        <div className="bar-row wide" key={w.wave}><span>{w.wave}</span>
          <div className="bar"><div style={{ width: `${(w.elements / 120) * 100}%`, background: w.status.startsWith("Auto") ? "#b45309" : "#DA291C" }} /></div>
          <span className="right">{w.elements} · {w.status}</span></div>
      ))}
      <Guardrails items={["Canary region first", "Automatic hold if KPIs degrade"]} /><Tag />
    </Box>
  );
}

function Evidence() {
  return (
    <Box id="evidence-pack" title="Evidence pack">
      <ul className="checks">{evidenceItems.map((e) => <li key={e}>✔ {e}</li>)}</ul><Tag />
    </Box>
  );
}

export function Burndown() {
  const W = 520, H = 220, p = 34;
  const x = (t: number) => p + (t / 144) * (W - p * 2);
  const y = (v: number) => H - p - (v / 312) * (H - p * 2);
  const line = (k: "total" | "critical") => burndown.map((b, i) => `${i ? "L" : "M"}${x(b.t)},${y(b[k])}`).join(" ");
  return (
    <Box id="burndown" title="Exposure burn-down">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Exposure burn-down from 312 to 0 over six days; the 19 externally reachable elements reach 0 at T plus 1 hour 30 minutes" className="chart">
        <line x1={p} y1={H - p} x2={W - p} y2={H - p} stroke="#999" /><line x1={p} y1={p} x2={p} y2={H - p} stroke="#999" />
        <path d={line("total")} fill="none" stroke="#DA291C" strokeWidth="3" />
        <path d={line("critical")} fill="none" stroke="#1F1F1F" strokeWidth="3" strokeDasharray="5 3" />
        {burndown.filter((b) => b.t !== 1.5).map((b) => <text key={b.label} x={x(b.t)} y={H - 12} fontSize="10" textAnchor="middle">{b.label}</text>)}
        <text x={x(1.5) + 6} y={y(0) - 8} fontSize="11" fontWeight="700">19 → 0 at T+1:30</text>
        <text x={p + 4} y={p - 8} fontSize="11">312</text>
      </svg>
      <div className="legend"><span className="chip red">All vulnerable (312 → 0)</span><span className="chip">Externally reachable (19 → 0 at T+1:30)</span></div><Tag />
    </Box>
  );
}

export function DomainSplit() {
  return (
    <Box id="domain-split" title="Remaining vulnerable elements by domain">
      <div className="table-wrap"><table><thead><tr><th>Checkpoint</th><th>Wireless</th><th>Wireline</th><th>IT / OSS</th></tr></thead>
        <tbody>{domainBurn.map((d) => <tr key={d.label}><td>{d.label}</td><td>{d.wireless}</td><td>{d.wireline}</td><td>{d.it}</td></tr>)}</tbody></table></div><Tag />
    </Box>
  );
}

export function KpiCards({ highlight }: { highlight?: string }) {
  return (
    <div className="kpi-grid" data-tour-id="kpi-cards">
      {kpis.map((k, i) => (
        <div className={`kpi ${i === 0 ? "lead" : ""} ${highlight === k.id ? "hl" : ""}`} key={k.id}>
          <h4>{k.label}</h4>
          <div className="vs"><div><small>Today (illustrative)</small><b>{k.today}</b></div><div className="ai"><small>AI-assisted</small><b>{k.ai}</b></div></div>
          {k.sub && <p className="sub">{k.sub}</p>}
          <Tag />
        </div>
      ))}
    </div>
  );
}

function Board() {
  return (
    <>
      <KpiCards />
      <Box id="board-brief" title="Board / executive summary">
        <ul>
          <li><b>Time to know:</b> under 10 minutes</li>
          <li><b>Time to close critical external exposure:</b> 90 minutes (19 of 19 externally reachable elements closed at T+1:30)</li>
          <li><b>Time to remediate:</b> 6 days, 312 of 312 elements</li>
          <li><b>Residual risk:</b> [validate with Rogers] vendor-managed items tracked to SLA</li>
          <li><b>Lessons learned:</b> improve CMDB OS-version coverage (27 unknown)</li>
        </ul><Tag />
      </Box>
      <div className="two-col"><Burndown /><DomainSplit /></div>
    </>
  );
}

export function AgentCards({ active = -1 }: { active?: number }) {
  return (
    <div className="agent-grid" data-tour-id="agent-cards">
      {agents.map((a, i) => (
        <article className={`card agent ${active === i ? "hl" : ""}`} key={a.name}>
          <h3>{a.name} <span className="chip">Stage {a.stage}</span></h3>
          <p>{a.purpose}</p>
          <dl>
            <dt>Inputs</dt><dd>{a.inputs}</dd><dt>Outputs</dt><dd>{a.outputs}</dd><dt>Tools</dt><dd>{a.tools}</dd>
            <dt>Human checkpoint</dt><dd>{a.checkpoint}</dd><dt>KPI owned</dt><dd>{a.kpi}</dd>
          </dl>
          <div className="chips">{a.guardrails.map((g) => <span className="chip guard" key={g}>🛡 {g}</span>)}</div>
        </article>
      ))}
    </div>
  );
}

function AgentsAnimated() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reducedMotion()) return;
    const t = setInterval(() => setI((v) => (v + 1) % agents.length), 1100);
    return () => clearInterval(t);
  }, []);
  return <AgentCards active={reducedMotion() ? -1 : i} />;
}

export function Architecture({ highlight }: { highlight?: string }) {
  return (
    <div className="arch">
      {architecture.map((l) => (
        <div className={`layer ${highlight === l.id ? "hl" : ""}`} key={l.id} data-tour-id={l.id}>
          <h4>{l.name}</h4><p>{l.items}</p>
        </div>
      ))}
    </div>
  );
}

export function Panel({ step, presenter }: { step: Step; presenter?: boolean }) {
  const map: Record<PanelKey, React.ReactNode> = {
    reality: <Reality />, alert: <Alert step={step} />, intake: <Intake step={step} />, exposure: <Exposure />,
    attack: <Attack />, doors: <Doors />,
    brief: <Brief step={step} presenter={presenter} />, risk: <Risk />, split: <Split step={step} presenter={presenter} />,
    controls: <><Controls /><Burndown /></>, lab: <Lab />, change: <Change step={step} />, rollout: <Rollout />, evidence: <Evidence />,
    board: <Board />, agents: <AgentsAnimated />, governance: <Architecture highlight="arch-governance" />,
  };
  return <>{map[step.panel]}</>;
}

export { steps };
