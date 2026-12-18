// Single source of truth for the illustrative "Operation Red Signal" story.
// All figures and identifiers are fictional / illustrative – validate with Rogers.

export type PanelKey =
  | "reality" | "alert" | "intake" | "exposure" | "attack" | "brief" | "risk" | "doors" | "split" | "controls"
  | "lab" | "change" | "rollout" | "evidence" | "board" | "agents" | "governance";

export type Route = "scenario" | "kpi" | "agents" | "architecture";

export interface Kpi {
  id: string;
  label: string;
  today: string;
  ai: string;
  from: number;
  to: number;
  unit: string;
  sub?: string;
}

export interface Step {
  n: number;
  time: string;
  raceT: number;
  title: string;
  soWhat: string;
  agent: string;
  icon: string;
  route: Route;
  panel: PanelKey;
  kpi: string;
  what: string;
  console: string[];
  decision: { checkpoint: boolean; approver: string; title: string; body: string };
  why: string;
  artifact: string;
  spotlights: string[];
  notes: string[];
  question: { q: string; a: string };
}

export const PRODUCT = "Rogers NetShield AI";
export const SUBTITLE = "Agentic CVE response across wireless and wireline";
export const FOOTER = "Illustrative demo – mock data and fictional CVE identifiers";
export const CVE = "CVE-2027-40411";

export const personas = [
  { id: "ciso", name: "CISO", focus: "Know your exposure in minutes, prove control to the board and regulators, and never trade security for a bad change." },
  { id: "cto", name: "CTO", focus: "Cut critical-vulnerability cycle time across both networks without adding risk to service availability." },
  { id: "noc", name: "NOC / Network Ops", focus: "See every change coming, watch live health during rollout, and get an automatic hold when KPIs degrade." },
  { id: "wireless", name: "Wireless Engineering", focus: "Know which RAN, 5G core and transport elements are affected, and validate fixes in the lab before a cell site is touched." },
  { id: "wireline", name: "Wireline & Access Engineering", focus: "Find affected headend, CMTS-aggregation and fibre-access elements fast, with MOPs and rollback plans ready by region." },
  { id: "change", name: "Change Manager", focus: "Receive complete, rule-compliant change tickets and MOPs, approve in Teams, and keep a staged rollout under control." },
];

export const heard = [
  "Fragmented asset and software inventory across wireless, wireline and IT",
  "Vendor-managed elements with separate fix cycles and contract SLAs",
  "Manual impact assessment: which services and customers sit behind each element",
  "Change risk on critical infrastructure makes patching slow and cautious",
  "Regulatory and audit evidence is assembled by hand after the fact",
];

export const kpis: Kpi[] = [
  { id: "close", label: "Time to close critical external exposure", today: "~5 days", ai: "90 minutes", from: 7200, to: 90, unit: "min", sub: "vs < 3 hr AI attacker breakout (FBI, Nov 2026)" },
  { id: "know", label: "Time to know what's exposed", today: "2–3 days", ai: "under 10 minutes", from: 4320, to: 10, unit: "min" },
  { id: "soc", label: "Time from first attack attempt to SOC confirmation", today: "hours", ai: "under 10 minutes", from: 180, to: 10, unit: "min" },
  { id: "fix", label: "End-to-end time to fix critical CVEs", today: "30 days", ai: "7 days", from: 30, to: 7, unit: "days" },
  { id: "verified", label: "% elements with verified OS version", today: "70%", ai: "98%", from: 70, to: 98, unit: "%" },
  { id: "periph", label: "Peripheral systems in inventory with verified versions", today: "60%", ai: "97%", from: 60, to: 97, unit: "%" },
  { id: "ecfr", label: "Emergency change failure rate", today: "15%", ai: "under 5%", from: 15, to: 5, unit: "%" },
  { id: "audit", label: "Audit evidence assembly", today: "2 weeks manual", ai: "generated at close", from: 14, to: 0, unit: "days" },
];

export const TAGLINE = "Attackers now have AI agents. So do you — with humans in control.";
export const HERO = "A critical CVE drops at 06:12. AI attack agents start scanning for it before your team finishes coffee. Watch what happens next.";
export const CORE = "The patch window has collapsed. AI-driven attackers chain known weaknesses at machine speed; defence has to close exposure at machine speed too, with every production decision approved by a human.";
export const FINALE = "Exposure closed before the attacker's clock ran out — and every decision made by a person, logged and auditable.";
export const FINALE_NOTE = "We can't slow the attacker down. We can make sure the door is shut before they arrive.";

export const threatIntel = [
  { text: "Nov 13, 2026 — FBI FLASH: the ARTEX autonomous penetration testing framework is being used by threat actors to automate intrusions from reconnaissance through data exfiltration. Targeted sectors include telecommunications.", url: "https://www.fbi.gov/investigate/cyber/alerts/2026/threat-overview-of-artex-autonomous-penetration-testing-framework", src: "FBI FLASH, Nov 13, 2026" },
  { text: "Some intrusions reached privileged access in under 3 hours.", url: "https://www.fbi.gov/investigate/cyber/alerts/2026/threat-overview-of-artex-autonomous-penetration-testing-framework", src: "FBI FLASH, Nov 13, 2026" },
  { text: "It targets the systems that get less attention: partner and supplier portals, legacy services, third-party integrations.", url: "https://www.fbi.gov/investigate/cyber/alerts/2026/threat-overview-of-artex-autonomous-penetration-testing-framework", src: "FBI FLASH, Nov 13, 2026" },
  { text: "Dec 5, 2026 — FBI PSA: SI-enabled campaigns are widening across critical-infrastructure sectors.", url: "https://www.ic3.gov/PSA/2026/PSA261205", src: "FBI PSA, Dec 5, 2026" },
];
export const threatClose = "What this means for a national carrier: the window between disclosure and exploitation is now hours, not weeks.";

export const BREAKOUT_T = 180;
export const raceAttacker = [
  { t: 0, label: "CVE public" },
  { t: 35, label: "Automated exploit attempts appear in public threat intel" },
  { t: 50, label: "Machine-speed scanning of Canadian carrier address space observed" },
  { t: 100, label: "First exploit attempts against a Rogers management interface (blocked)" },
];
export const raceDefender = [
  { t: 3, label: "Event triaged" },
  { t: 9, label: "Exposure known" },
  { t: 22, label: "CISO brief approved" },
  { t: 40, label: "Risk ranked" },
  { t: 75, label: "Compensating controls approved" },
  { t: 90, label: "Externally reachable elements closed" },
];

export const peripherals = [
  "Legacy OSS jump host running the vulnerable component",
  "Dealer / partner portal running the vulnerable component",
  "Vendor remote-access gateway running the vulnerable component",
];

export const estate = {
  scanned: 1840,
  vulnerable: 312,
  wireless: 141,
  wireline: 128,
  it: 43,
  external: 19,
  vendorManaged: 96,
  unknownOs: 27,
};

export const burndown = [
  { t: 0, label: "T+0", total: 312, critical: 19 },
  { t: 1.5, label: "T+1:30", total: 312, critical: 0 },
  { t: 24, label: "T+1d", total: 300, critical: 0 },
  { t: 48, label: "T+2d", total: 280, critical: 0 },
  { t: 72, label: "T+3d", total: 210, critical: 0 },
  { t: 96, label: "T+4d", total: 140, critical: 0 },
  { t: 120, label: "T+5d", total: 62, critical: 0 },
  { t: 144, label: "T+6d", total: 0, critical: 0 },
];

export const domainBurn = [
  { label: "T+0", wireless: 141, wireline: 128, it: 43 },
  { label: "T+2d", wireless: 132, wireline: 120, it: 28 },
  { label: "T+4d", wireless: 70, wireline: 58, it: 12 },
  { label: "T+6d", wireless: 0, wireline: 0, it: 0 },
];

export const riskRows = [
  { rank: 1, element: "TRN-BH-0142", domain: "Wireless transport", exposure: "Mgmt reachable externally", carries: "911 routing, [X] cell sites", score: 98 },
  { rank: 2, element: "CAG-HE-0377", domain: "Wireline aggregation", exposure: "Mgmt reachable externally", carries: "Enterprise SLA, voice", score: 97 },
  { rank: 3, element: "TRN-BH-0150", domain: "Wireless transport", exposure: "Mgmt reachable externally", carries: "Dense urban cell sites", score: 96 },
  { rank: 4, element: "FAG-OL-0061", domain: "Fibre aggregation", exposure: "Mgmt reachable externally", carries: "Enterprise SLA", score: 94 },
  { rank: 5, element: "OSS-JH-0009", domain: "IT / OSS", exposure: "Mgmt reachable externally", carries: "OSS orchestration access", score: 93 },
  { rank: 6, element: "CAG-HE-0391", domain: "Wireline aggregation", exposure: "Mgmt reachable externally", carries: "IP video, broadband", score: 91 },
  { rank: 7, element: "TRN-BH-0188", domain: "Wireless transport", exposure: "Mgmt reachable externally", carries: "5G core backhaul", score: 90 },
  { rank: 8, element: "OSS-JH-0014", domain: "IT / OSS", exposure: "Mgmt reachable externally", carries: "Inventory sync", score: 88 },
];

export const controls = [
  "Restrict management-plane ACLs to the jump-host range on the 19 priority elements",
  "Disable the exposed SSH/management service where safe (verified per element)",
  "Heightened monitoring: Sentinel analytic rule for the exploit pattern",
  "Emergency change raised and approved at T+1:15; applied and live at T+1:30",
];

export const labResults = [
  { config: "Wireless transport – 8 replica configs", result: "Pass", note: "Fixed OS boots, routing and QoS intact" },
  { config: "Wireline aggregation – 6 replica configs", result: "1 incompatibility", note: "Legacy VLAN template rejected; fix proposed and re-tested" },
  { config: "OSS jump host – 2 replica builds", result: "Pass", note: "Management tooling unaffected" },
];

export const rolloutWaves = [
  { wave: "Canary region", elements: 24, status: "Complete" },
  { wave: "Wave 1", elements: 70, status: "Complete" },
  { wave: "Wave 2", elements: 98, status: "Auto-paused (KPI blip) → resumed after review" },
  { wave: "Wave 3", elements: 120, status: "Complete" },
];

export const evidenceItems = [
  "Timeline with timestamps for every agent action",
  "Named approvals (brief, strategy, emergency change, CAB, wave resume)",
  "Actions taken per element, with before/after OS version",
  "Re-scan results and updated CMDB records",
  "Residual risk statement and vendor ticket status",
  "Draft regulatory notification [validate obligations with Rogers Legal/Regulatory]",
  "Draft post-incident review",
];

const rawSteps: Step[] = [
  {
    n: 0, time: "T+0:00", raceT: 0, title: "The new reality", soWhat: "The window between disclosure and exploitation is now hours, not weeks.",
    agent: "Public threat intelligence", icon: "⚡", route: "scenario", panel: "reality", kpi: "close",
    what: `${CORE} The next steps walk one illustrative critical CVE through that race.`,
    console: ["Summarising public FBI advisories (sources linked on screen)…", "No Rogers data used in this step", "Framing: the attacker's clock vs the defender's clock"],
    decision: { checkpoint: false, approver: "CISO", title: "Set the context", body: "Agree the framing: this is public threat intelligence; the scenario that follows is illustrative." },
    why: "Your patch process was built for a world of weeks; the threat clock now runs in hours.",
    artifact: "Threat context",
    spotlights: ["reality-card", "race-bar"],
    notes: ["This isn't hypothetical. The FBI says telecom is on the target list and some breaches reach privileged access in under three hours. Our patch process was built for a world of weeks.", "Only the FBI facts on this tile are real-world claims; every Rogers-specific item is illustrative.", "The scenario does not imply Rogers has been targeted or breached."],
    question: { q: "Is this saying Rogers has been targeted?", a: "No. This is public threat intelligence; the scenario that follows is illustrative and implies no targeting or breach." },
  },
  {
    n: 1, time: "T+0:00", raceT: 0, title: "The 06:12 alert", soWhat: "A critical CVE lands; you hear about it from the system, not from the news.",
    agent: "CVE Intake Agent", icon: "🚨", route: "scenario", panel: "alert", kpi: "know",
    what: `A critical advisory lands Monday 06:12 ET: illustrative ${CVE}, CVSS 9.8, pre-auth remote code execution in the SSH/management service of a network operating system. It is added to CISA KEV, EPSS is 0.94, and the Canadian Centre for Cyber Security and the vendor PSIRT publish within the hour. Public exploit code is expected within hours; AI-driven attack frameworks can weaponize it at machine speed.`,
    console: ["Polling CISA KEV, NVD, EPSS, Cyber Centre, vendor PSIRT feeds…", `New critical advisory detected: ${CVE} (CVSS 9.8, KEV, EPSS 0.94)`, "Teams alert sent to SOC lead and CISO on-call"],
    decision: { checkpoint: false, approver: "SOC lead / CISO on-call", title: "Acknowledge alert", body: "A human is notified immediately; the agent takes no network action." },
    why: "The clock starts when the advisory lands – the system, not a news headline, starts yours.",
    artifact: "Teams alert to SOC lead and CISO on-call",
    spotlights: ["alert-card", "illustrative-badge"],
    notes: ["This is one illustrative CVE; the pattern repeats for every critical advisory.", "The same OS runs on mobile transport, cable aggregation, fibre aggregation and OSS jump hosts – one CVE, both networks.", "Everything on screen is illustrative; real figures come from Rogers' own inventory."],
    question: { q: "Where do the advisories come from?", a: "Public and vendor feeds Rogers already trusts – CISA KEV, NVD, EPSS, the Cyber Centre and vendor PSIRTs. [validate feed list with Rogers]" },
  },
  {
    n: 2, time: "T+0:03", raceT: 3, title: "One event, not nine", soWhat: "Duplicate feeds and scanner noise collapse into a single tracked event.",
    agent: "CVE Intake Agent", icon: "🧩", route: "scenario", panel: "intake", kpi: "know",
    what: "Six feed items and three scanner findings describe the same vulnerability. The Intake Agent correlates them by CVE, vendor and product into a single event so no one triages the same issue nine times.",
    console: ["Correlating 6 feed items + 3 scanner findings…", `Merged into 1 event: ${CVE}`, "Opened tracking record and war-room channel in Teams"],
    decision: { checkpoint: false, approver: "SOC lead", title: "Event owner assigned", body: "The SOC lead confirms ownership of the single event." },
    why: "Analysts start from one trusted event, not a pile of tickets.",
    artifact: "Single correlated event record",
    spotlights: ["console", "guardrail-chips"],
    notes: ["Nine signals, one event – this is where analyst hours disappear today.", "Intake only reads feeds; it has no access to network elements.", "Dedup rules are policy-as-code and visible to the SOC."],
    question: { q: "What if the agent merges two different CVEs by mistake?", a: "Correlation keys on CVE ID, vendor and product; low-confidence merges are routed to the SOC lead rather than auto-merged." },
  },
  {
    n: 3, time: "T+0:09", raceT: 9, title: "What's exposed, in minutes", soWhat: "312 affected elements across wireless, wireline and IT – found in nine minutes.",
    agent: "Asset Discovery Agent", icon: "🗺️", route: "scenario", panel: "exposure", kpi: "verified",
    what: "The Asset Discovery Agent queries the network knowledge graph (element → OS version → domain → owner → services carried → customers impacted) and returns every affected element, split by domain, plus a CMDB gap list.",
    console: ["Querying network knowledge graph for vulnerable OS versions…", "1,840 candidate elements scanned → 312 confirmed vulnerable", "Wireless transport 141 · Wireline aggregation 128 · IT/OSS 43", "CMDB gap: 27 elements with unknown OS version – flagged for live verification"],
    decision: { checkpoint: false, approver: "Network Security", title: "Review CMDB gaps", body: "Network Security reviews the 27 elements flagged for live verification." },
    why: "You know your exposure in minutes, and you see where your inventory is blind.",
    artifact: "Exposure map and CMDB gap list",
    spotlights: ["exposure-map", "kpi-ticker"],
    notes: ["Today this question takes two to three days of spreadsheets and emails.", "The knowledge graph reuses Rogers' current data platform – no rip-and-replace.", "The 27 unknown-OS elements are surfaced, not hidden – that is a feature."],
    question: { q: "How accurate is the inventory behind this?", a: "Only as good as the CMDB – which is why the agent lists the gaps and proposes live verification, raising verified-OS coverage over time. [validate current coverage with Rogers]" },
  },
  {
    n: 4, time: "T+0:50–1:40", raceT: 50, title: "Agentic attack detected", soWhat: "Sentinel and Defender spot machine-speed behaviour; the 19 elements jump to “Exploitation in progress”.",
    agent: "Threat Watch Agent", icon: "📡", route: "scenario", panel: "attack", kpi: "soc",
    what: "In this illustrative scenario, Microsoft Sentinel and Defender flag machine-speed behaviour against management interfaces: rapid bursts of requests, fast retries of failed requests, and automated reconnaissance across many elements at once. The Threat Watch Agent correlates it with the CVE event and raises the 19 externally reachable elements to “Exploitation in progress”.",
    console: ["Sentinel + Defender: machine-speed behaviour against management interfaces", "Pattern: request bursts · fast retries · many elements probed at once", `Correlated with ${CVE} event → 19 elements raised to “Exploitation in progress”`, "SOC lead alerted in Teams – awaiting confirmation"],
    decision: { checkpoint: true, approver: "SOC lead", title: "Confirm and invoke the emergency path", body: "Confirm the correlated evidence and invoke the emergency change path. The agent recommends; it does not block anything itself." },
    why: "You learn an attack is under way in minutes, with the evidence, and a named person decides the response.",
    artifact: "Exploitation-in-progress flag + SOC alert",
    spotlights: ["attack-outcome", "race-bar", "checkpoint"],
    notes: ["Illustrative scenario: it does not imply Rogers has been targeted or breached.", "Detection is at machine speed; the response decision stays with the SOC lead.", "Every correlation cites its evidence, so the SOC can verify it."],
    question: { q: "Are we fighting AI with AI that acts on its own?", a: "No. Our agents move at machine speed on detection, analysis and preparation; every action on the network goes through a named human approval, and every step is logged." },
  },
  {
    n: 5, time: "T+0:22", raceT: 22, title: "Your brief, your approval", soWhat: "A one-page brief drafted for you; nothing circulates until you approve it.",
    agent: "Assessment Agent", icon: "📝", route: "scenario", panel: "brief", kpi: "know",
    what: "The Assessment Agent drafts a one-page brief: what it is, where it is, how bad it is, and what we are doing. It is labelled “Generated by AI – verified against source” and held until the CISO approves it in Teams.",
    console: ["Drafting CISO brief from event + exposure data…", "Cross-checking every figure against source records", "Brief ready – awaiting CISO approval in Teams"],
    decision: { checkpoint: true, approver: "CISO", title: "Approve CISO brief for circulation", body: `One-page brief on ${CVE}: 312 elements affected, 19 externally reachable, 96 vendor-managed. Approve to circulate.` },
    why: "You control what leadership reads, and every figure traces back to a source.",
    artifact: "CISO assessment brief",
    spotlights: ["brief-card", "checkpoint"],
    notes: ["First human checkpoint: the CISO approves before anything leaves the security team.", "The brief carries an explicit AI-generated label and source links.", "Drafting a brief like this by hand typically takes hours."],
    question: { q: "Could the AI put a wrong number in the brief?", a: "Figures are pulled from source systems, not generated, and verified before display; you approve before circulation." },
  },
  {
    n: 5, time: "T+0:40", raceT: 40, title: "Risk in Rogers context", soWhat: "The 19 externally reachable elements rank first – based on what they carry, not just CVSS.",
    agent: "Risk Agent", icon: "🎯", route: "scenario", panel: "risk", kpi: "close",
    what: "The Risk Agent scores each element using CVSS, EPSS, KEV status, exposure and the services it carries – such as 911/emergency calling, enterprise SLAs and cell-site density. Owners confirm ownership in Teams.",
    console: ["Scoring 312 elements: CVSS + EPSS + KEV + exposure + services carried", "19 elements have management interfaces reachable externally → ranked first", "Requesting owner confirmation in Teams for top 19"],
    decision: { checkpoint: true, approver: "Domain / application owners", title: "Confirm ownership of priority elements", body: "Each owner confirms the element and the services it carries before priority is locked." },
    why: "Effort goes to the elements that matter most to customers and the business.",
    artifact: "Ranked risk table",
    spotlights: ["risk-table"],
    notes: ["Raw CVSS treats every router equally – business context does not.", "Scoring weights are policy-as-code and reviewable by the CISO office.", "Owners confirm in Teams, so the ranking has human accountability."],
    question: { q: "Who decides the weights in the score?", a: "The CISO office owns the policy-as-code thresholds; the agent applies them consistently. [validate weighting with Rogers]" },
  },
  {
    n: 7, time: "T+0:40", raceT: 40, title: "The overlooked doors", soWhat: "AI attackers go for the side doors. So does NetShield.",
    agent: "Risk Agent", icon: "🚪", route: "scenario", panel: "doors", kpi: "periph",
    what: "The Risk Agent also flags the peripheral systems AI-driven attackers prefer – in this illustrative scenario, a legacy OSS jump host, a dealer/partner portal and a vendor remote-access gateway, all running the vulnerable component.",
    console: ["Scanning peripheral inventory for the vulnerable component…", "3 peripheral systems flagged: jump host · partner portal · vendor gateway", "Tagged “peripheral” and added to the priority list", "Requesting owner confirmation in Teams"],
    decision: { checkpoint: false, approver: "Application / domain owners", title: "Confirm peripheral system ownership", body: "Owners confirm the peripheral systems and their exposure before they join the priority list." },
    why: "The side doors get the same attention as the crown jewels.",
    artifact: "Peripheral systems list",
    spotlights: ["peripheral-systems", "exposure-map"],
    notes: ["Peripheral systems are often the least inventoried and the first to be probed.", "This is why inventory coverage of the periphery is a headline KPI.", "Illustrative systems only; real candidates come from Rogers' inventory."],
    question: { q: "Where would an AI attacker get in first?", a: "Usually not the crown jewels: the legacy jump host, the partner portal, the vendor gateway. That's why inventory coverage of the periphery is a KPI." },
  },
  {
    n: 6, time: "T+1:15", raceT: 75, title: "Own vs vendor-managed", soWhat: "Rogers-owned elements get a plan; vendor-managed ones get a ready-to-send ticket.",
    agent: "Mitigation Agent", icon: "⚖️", route: "scenario", panel: "split", kpi: "close",
    what: "The Mitigation Agent splits the work. Rogers-owned elements get a remediation plan; the 96 vendor-managed elements get a vendor ticket drafted with the fix version, contract SLA and escalation path. Interim controls are proposed.",
    console: ["Splitting 312 elements: 216 Rogers-owned · 96 vendor-managed", "Drafting vendor ticket: fix version, contract SLA, escalation path", "Proposing interim compensating controls", "Awaiting Head of Network Security approval"],
    decision: { checkpoint: true, approver: "Head of Network Security", title: "Approve mitigation strategy", body: "Approve the own/vendor split, vendor ticket and proposed compensating controls." },
    why: "Vendor-managed elements stop being the long tail nobody is chasing.",
    artifact: "Remediation plan + vendor ticket draft",
    spotlights: ["split-plan", "vendor-ticket", "checkpoint"],
    notes: ["Vendor coordination is one of the biggest delays today.", "The ticket is drafted, not sent, until a human approves.", "Contract SLAs come from managed-services records. [validate with Rogers]"],
    question: { q: "Does the agent contact vendors on its own?", a: "No. It drafts the ticket; a named Rogers approver sends it." },
  },
  {
    n: 7, time: "T+1:30", raceT: 90, title: "Closing the door first", soWhat: "Exposure on the 19 critical elements drops to zero while patching is still being planned.",
    agent: "Mitigation Agent", icon: "🔒", route: "scenario", panel: "controls", kpi: "close",
    what: "Compensating controls are approved at T+1:15 and go live at T+1:30 through an emergency change: management-plane ACLs are restricted on the 19 externally reachable elements, so external exposure falls to zero while patching is planned – well inside the < 3 hr AI breakout window.",
    console: ["Emergency change prepared for 19 externally reachable elements", "Approved by named approver at T+1:15", "ACL change applied at T+1:30 · external reachability re-verified: 0 of 19 exposed"],
    decision: { checkpoint: true, approver: "Emergency change approver", title: "Approve emergency change", body: "Apply management-plane ACL restrictions on the 19 externally reachable elements." },
    why: "You prove the most dangerous exposure is closed in 90 minutes, before the attacker's clock runs out.",
    artifact: "Emergency change record + re-verified exposure",
    spotlights: ["race-bar", "controls-list", "burndown"],
    notes: ["This is the headline: time to close critical external exposure falls from about five days to 90 minutes – 90 minutes ahead of the < 3 hr breakout marker (illustrative).", "The change is a normal emergency change with a named approver.", "Patching follows later, with the door already closed."],
    question: { q: "Does the AI change production on its own?", a: "No. Every production change passes a named human approval; agents are read-only on network elements until change is approved." },
  },
  {
    n: 8, time: "T+1d", raceT: 1440, title: "Proven in the lab", soWhat: "The fix is tested on lab replicas first; failure blocks promotion.",
    agent: "Lab/Test Agent", icon: "🧪", route: "scenario", panel: "lab", kpi: "ecfr",
    what: "The Lab/Test Agent runs the fixed OS version against lab replicas of the wireless transport and wireline aggregation configurations. One incompatibility is caught and a fix is proposed before anything reaches production.",
    console: ["Loading replica configs: wireless transport, wireline aggregation, OSS", "Running fixed OS version regression suite", "1 incompatibility found in wireline aggregation (legacy VLAN template)", "Fix proposed · re-test passed · promotion unblocked"],
    decision: { checkpoint: false, approver: "Engineering leads", title: "Review lab results", body: "Wireless and Wireline Engineering review the proposed configuration fix." },
    why: "Surprises happen in the lab, not on live customers.",
    artifact: "Lab validation report",
    spotlights: ["lab-results", "guardrail-chips"],
    notes: ["The agent works on lab replicas only – never on production.", "A failed test blocks promotion automatically.", "This is where the emergency change failure rate drops."],
    question: { q: "How faithful are the lab replicas?", a: "Fidelity depends on Rogers' lab coverage; gaps are reported as residual risk in the evidence pack. [validate with Rogers]" },
  },
  {
    n: 9, time: "T+2d", raceT: 2880, title: "Safe change, by design", soWhat: "Tickets, MOPs and rollback plans arrive complete; the CAB approves in Teams.",
    agent: "Change Agent", icon: "🛡️", route: "scenario", panel: "change", kpi: "ecfr",
    what: "The Change Agent builds the ServiceNow change tickets, MOPs, rollback plans and a maintenance-window plan by region. The CAB approves through Teams adaptive cards.",
    console: ["Creating change tickets in ServiceNow by region", "Generating MOPs and rollback plans", "Applying maintenance-window rules · canary region first", "Change package submitted to CAB via Teams"],
    decision: { checkpoint: true, approver: "Change Advisory Board", title: "Approve change package", body: "Approve the staged rollout: canary region first, then waves, with automatic hold if KPIs degrade." },
    why: "Speed comes from better preparation, not from skipping approval.",
    artifact: "Change tickets, MOPs, rollback plans",
    spotlights: ["change-card", "guardrail-chips", "checkpoint"],
    notes: ["The agent cannot self-approve – ever.", "Window rules are enforced automatically, region by region.", "Rollback plans are part of every ticket, not an afterthought."],
    question: { q: "What stops the agent from approving its own change?", a: "Entra agent identities have no approval rights; the CAB approval is a separate human action in Teams." },
  },
  {
    n: 10, time: "T+3–5d", raceT: 5760, title: "Staged rollout & auto-hold", soWhat: "Waves roll out under live NOC watch; a KPI blip pauses the wave automatically.",
    agent: "Change Agent", icon: "🌊", route: "scenario", panel: "rollout", kpi: "fix",
    what: "The patch goes to a canary region first, then in waves. The NOC sees live health. One wave auto-pauses on a KPI blip and resumes only after human review.",
    console: ["Canary region complete · KPIs healthy", "Wave 2 started…", "KPI deviation detected → wave auto-paused", "NOC reviewed · resumed by Change Manager"],
    decision: { checkpoint: true, approver: "Change Manager + NOC", title: "Resume paused wave", body: "Review the KPI blip and decide whether to resume Wave 2." },
    why: "Automatic safeguards protect customers while the fix lands quickly.",
    artifact: "Rollout log with pause/resume record",
    spotlights: ["rollout-waves", "guardrail-chips"],
    notes: ["The automatic hold is a guardrail, not a failure.", "The NOC sees the same live view the agents use.", "Resuming is always a named human decision."],
    question: { q: "What KPIs trigger a hold?", a: "Thresholds are policy-as-code set with the NOC – for example, alarm rate or traffic drop. [validate thresholds with Rogers]" },
  },
  {
    n: 11, time: "T+6d", raceT: 8640, title: "Evidence on close", soWhat: "Re-scan, CMDB update and audit evidence are generated at close – not assembled for two weeks.",
    agent: "Compliance Agent", icon: "📁", route: "scenario", panel: "evidence", kpi: "audit",
    what: "The Compliance Agent re-scans, updates the CMDB, and assembles the evidence pack – timeline, approvals, actions, residual risk – for internal audit and regulatory reporting, then drafts the post-incident review.",
    console: ["Re-scanning 312 elements: 0 vulnerable", "CMDB updated with verified OS versions", "Evidence pack assembled: timeline, approvals, actions, residual risk", "Post-incident review drafted"],
    decision: { checkpoint: false, approver: "Internal audit / Legal & Regulatory", title: "Review evidence pack", body: "Audit and Legal/Regulatory review the pack. [validate obligations with Rogers Legal/Regulatory]" },
    why: "Audit-ready proof is a by-product of the work, not a project after it.",
    artifact: "Evidence pack + post-incident review",
    spotlights: ["evidence-pack"],
    notes: ["Today evidence takes about two weeks of manual assembly.", "Every agent action is already logged, so the pack is generated, not written.", "Regulatory reporting obligations need to be validated with Rogers Legal/Regulatory."],
    question: { q: "Is this regulator-ready?", a: "It supplies the evidence; which obligations apply and the format are for Rogers Legal/Regulatory. [validate with Rogers]" },
  },
  {
    n: 12, time: "T+6d", raceT: 8640, title: "The board summary", soWhat: "A board-ready summary: exposure window, time to know, time to compensate, time to fix.",
    agent: "Coordinator Agent", icon: "📊", route: "kpi", panel: "board", kpi: "fix",
    what: "The Coordinator Agent produces the CISO's board and executive summary: exposure window, time to know, time to compensate, time to remediate, residual risk and lessons learned.",
    console: ["Aggregating timeline and KPIs", "Computing exposure window and residual risk", "Board summary drafted for CISO review"],
    decision: { checkpoint: false, approver: "CISO", title: "Review board summary", body: "The CISO edits and signs off before it goes to the board." },
    why: "You walk into the board with numbers, a timeline and proof.",
    artifact: "Board / executive summary",
    spotlights: ["kpi-cards", "burndown", "domain-split", "board-brief"],
    notes: ["These KPIs are the headline commitments of the programme.", "Burn-down shows the 19 critical elements at zero by T+1:30.", "All numbers are illustrative; the baseline needs measuring at Rogers."],
    question: { q: "Are these targets guaranteed?", a: "No – they are illustrative. A 30-day POC would measure real baselines. [validate with Rogers]" },
  },
  {
    n: 13, time: "All stages", raceT: 8640, title: "Who does what (agents)", soWhat: "Ten focused agents, each with a defined job, inputs, tools and human checkpoint.",
    agent: "All 9 agents", icon: "🤖", route: "agents", panel: "agents", kpi: "fix",
    what: "Ten specialised agents cover intake to compliance, with a Threat Watch Agent and a Coordinator running across stages. Each has defined inputs, outputs, tools, a human checkpoint and guardrails.",
    console: ["Intake → Discovery → Assessment → Risk → Mitigation", "Lab/Test → Change → Compliance", "Coordinator: assigns SMEs, posts to the Teams war room, keeps one timeline"],
    decision: { checkpoint: false, approver: "CISO office", title: "Agent registry review", body: "Every agent is registered, owned and reviewable." },
    why: "Small, auditable agents beat one opaque black box.",
    artifact: "Agent catalogue",
    spotlights: ["agent-cards", "guardrail-chips"],
    notes: ["Each agent has one job and a named human checkpoint.", "The Coordinator keeps a single timeline and war-room channel.", "Agents are registered and observable."],
    question: { q: "Can agents act on each other's output without a human?", a: "Only for read-only analysis; any production-affecting step requires a named human approval." },
  },
  {
    n: 14, time: "Always on", raceT: 8640, title: "Trust & governance", soWhat: "Least-privilege, read-only by default, fully logged – built for a CISO to trust.",
    agent: "Governance layer", icon: "🔐", route: "architecture", panel: "governance", kpi: "ecfr",
    what: "The governance layer gives each agent an Entra identity, least-privilege and read-only access by default, Purview audit of every action, policy-as-code thresholds, and an agent registry with observability.",
    console: ["Entra agent identity issued · least privilege", "Production access: read-only until change approved", "All actions logged to Purview audit", "Policy-as-code thresholds enforced"],
    decision: { checkpoint: false, approver: "CISO", title: "Approve governance policy", body: "The CISO office owns the policy-as-code thresholds and registry." },
    why: "You can prove who or what did what, and when.",
    artifact: "Governance controls",
    spotlights: ["arch-governance", "arch-sources", "arch-agents"],
    notes: ["Governance is the layer to dwell on with a CISO audience.", "It reuses Rogers' Microsoft security stack.", "Defender covers the IT estate; custom agents cover elements Defender cannot see."],
    question: { q: "What happens if an agent misbehaves?", a: "It is read-only by default, every action is logged, and the registry lets you disable it immediately." },
  },
];

// Step numbers (tile numbers) are assigned from position, so `n` above is ignored.
export const steps: Step[] = rawSteps.map((s, i) => ({ ...s, n: i }));

export const lanes = [
  { stage: "Know what's exposed", today: "Spreadsheets, scanner exports, emails to domain owners", ai: "Asset Discovery Agent queries the knowledge graph", delay: "2–3 days → <10 min", big: true },
  { stage: "Assess & brief", today: "Analyst writes the brief by hand", ai: "Assessment Agent drafts; CISO approves in Teams", delay: "Hours → minutes", big: false },
  { stage: "Prioritise", today: "CVSS only, manual service lookup", ai: "Risk Agent scores in Rogers context", delay: "Days → minutes", big: false },
  { stage: "Coordinate vendor-managed elements", today: "Vendor emails, chasing fix versions and SLAs", ai: "Mitigation Agent drafts vendor ticket with SLA and escalation", delay: "Days of chasing → same day", big: true },
  { stage: "Interim controls", today: "Ad hoc, ~5 days", ai: "Compensating controls via emergency change at T+1:30", delay: "~5 days → 90 min", big: false },
  { stage: "Validate & change", today: "Manual MOPs, window planning by email", ai: "Lab/Test + Change Agents; CAB approves in Teams", delay: "Weeks → days", big: false },
  { stage: "Roll out & close", today: "Manual evidence, 2 weeks after", ai: "Staged rollout; Compliance Agent generates evidence at close", delay: "2 weeks → at close", big: false },
];

export const agents = [
  { name: "CVE Intake Agent", stage: "1–2", purpose: "Detect and correlate advisories into one event.", inputs: "CISA KEV, NVD, EPSS, Cyber Centre, vendor PSIRTs, existing scanners", outputs: "Single event record, Teams alert", tools: "Feed connectors, Teams", checkpoint: "SOC lead assigns event owner", guardrails: ["Read-only", "No network access"], kpi: "Time to know" },
  { name: "Asset Discovery Agent", stage: "3", purpose: "Find every affected element and inventory gap.", inputs: "Network inventory/CMDB, element configs, knowledge graph", outputs: "Exposure map, CMDB gap list", tools: "Graph query, Azure AI Search", checkpoint: "Network Security reviews gaps", guardrails: ["Read-only", "Live verification flagged, not forced"], kpi: "% verified OS version" },
  { name: "Threat Watch Agent", stage: "Cross-stage (runs from T+0)", purpose: "Correlate live attack telemetry with open CVE events, detect machine-speed attack patterns, escalate priority.", inputs: "Sentinel incidents, Defender alerts, NOC alarms, threat intel feeds, CVE event state", outputs: "Exploitation-in-progress flag, priority escalation, SOC alert in Teams", tools: "Sentinel, Defender, Teams", checkpoint: "SOC lead confirms before the emergency change path is invoked", guardrails: ["Detection and recommendation only", "No blocking actions without approval", "Every correlation cites its evidence"], kpi: "Time from first attack attempt to SOC confirmation" },
  { name: "Assessment Agent", stage: "4", purpose: "Draft the one-page CISO brief.", inputs: "Event, exposure map, vendor PSIRT", outputs: "CISO brief (AI-labelled)", tools: "Document generation, Teams", checkpoint: "CISO approves brief", guardrails: ["Figures verified against source", "Held until approved"], kpi: "Time to know" },
  { name: "Risk Agent", stage: "5", purpose: "Rank elements by contextual risk.", inputs: "CVSS, EPSS, KEV, exposure, services carried", outputs: "Ranked risk table", tools: "Scoring policy, graph query", checkpoint: "Owners confirm ownership", guardrails: ["Policy-as-code weights", "Explainable scores"], kpi: "Time to compensating control" },
  { name: "Mitigation Agent", stage: "6–7", purpose: "Split own vs vendor work and propose compensating controls.", inputs: "Risk table, managed-services contracts, vendor PSIRTs", outputs: "Remediation plan, vendor tickets, interim controls", tools: "ServiceNow, Sentinel, ACL templates", checkpoint: "Head of Network Security approves", guardrails: ["Drafts only", "No production writes without change approval"], kpi: "Time to compensating control" },
  { name: "Lab/Test Agent", stage: "8", purpose: "Validate fixes on lab replicas.", inputs: "Fixed OS images, replica element configs", outputs: "Lab validation report", tools: "Lab automation", checkpoint: "Engineering leads review", guardrails: ["Lab-only", "Blocks promotion on failure"], kpi: "Emergency change failure rate" },
  { name: "Change Agent", stage: "9–10", purpose: "Build change packages and run staged rollout.", inputs: "Lab report, maintenance windows, NOC health", outputs: "Tickets, MOPs, rollback plans, rollout log", tools: "ServiceNow, NOC alarms", checkpoint: "CAB approves; Change Manager resumes holds", guardrails: ["Cannot self-approve", "Window rules enforced", "Auto-hold on KPI degradation"], kpi: "Emergency change failure rate" },
  { name: "Compliance Agent", stage: "11", purpose: "Verify, record and assemble audit evidence.", inputs: "Re-scan results, approvals, action logs", outputs: "Evidence pack, CMDB update, post-incident review", tools: "Scanners, CMDB, Purview audit", checkpoint: "Audit / Legal review", guardrails: ["Immutable logs", "Read-only on elements"], kpi: "Audit evidence assembly" },
  { name: "Coordinator Agent", stage: "All", purpose: "Assign SMEs, post status, keep one timeline, write board summary.", inputs: "All agent outputs, org directory", outputs: "War-room updates, board summary", tools: "Teams, ServiceNow", checkpoint: "CISO reviews board summary", guardrails: ["Cannot approve changes", "Every message logged"], kpi: "End-to-end time to fix" },
];

export const architecture = [
  { id: "arch-sources", name: "Sources", items: "Threat feeds (CISA KEV, NVD, EPSS, Cyber Centre, vendor PSIRTs) · scanners · network inventory/CMDB · element configs · ServiceNow · NOC alarms" },
  { id: "arch-data", name: "Data", items: "Rogers' existing Azure data platform (Databricks / Delta Lake / Microsoft Fabric) + network knowledge graph. Reuses Rogers' current platform, no rip-and-replace." },
  { id: "arch-agents", name: "Agents", items: "Azure AI Foundry Agent Service · MCP tools · Azure AI Search for grounding" },
  { id: "arch-secops", name: "Security operations", items: "Microsoft Defender (exposure management for the IT estate) · Microsoft Sentinel (detection and monitoring). Custom agents cover network elements Defender cannot see." },
  { id: "arch-human", name: "Human interface", items: "Microsoft Teams (alerts, approvals, war room) · Copilot" },
  { id: "arch-governance", name: "Governance", items: "Entra agent identities · least-privilege and read-only by default · Purview audit · every agent action logged · policy-as-code thresholds · agent registry and observability" },
];

export const roadmap = [
  { phase: "Phase 0", name: "30-day POC", detail: "Top 3 jobs: Intake, Asset Discovery, Assessment brief. No production writes." },
  { phase: "Phase 1", name: "Risk, strategy, threat watch and coordination", detail: "Risk, Mitigation, Threat Watch and Coordinator agents.", extra: "Attack yourself first: continuous exposure checks of Rogers' external and peripheral surface (Microsoft Defender exposure management for the IT estate; network-element checks via the Asset Discovery and Risk agents), so exposed services are found before an outside agent finds them." },
  { phase: "Phase 2", name: "Lab and change automation", detail: "Lab/Test and Change agents with CAB approval in Teams." },
  { phase: "Phase 3", name: "Closed loop and evidence", detail: "Compliance Agent, re-scan and evidence at close." },
];

export const roadmapNote = "Shares the network inventory and topology graph with Rogers' autonomous-network use cases (e.g. fibre-cut response).";

export const tour: Record<string, { title: string; text: string }> = {
  "persona-switcher": { title: "Persona switcher", text: "Switch who the demo speaks to. Default is the CISO." },
  "illustrative-badge": { title: "Illustrative badge", text: "Every number carries this label. Nothing here is real Rogers data." },
  "tile-board": { title: "Tile board", text: "Fourteen steps in story order. Click any tile to present it." },
  "alert-card": { title: "The advisory", text: `${CVE}: CVSS 9.8, pre-auth RCE, on CISA KEV, EPSS 0.94.` },
  "console": { title: "Agent console", text: "What the AI did, line by line." },
  "guardrail-chips": { title: "Guardrails", text: "Each agent's hard limits: read-only, lab-only, cannot self-approve." },
  "exposure-map": { title: "Exposure map", text: "312 vulnerable elements split across wireless, wireline and IT, with 19 externally reachable." },
  "kpi-ticker": { title: "KPI ticker", text: "Which headline KPI this step moves." },
  "brief-card": { title: "CISO brief", text: "AI-drafted, verified against source, held for your approval." },
  "checkpoint": { title: "Human checkpoint", text: "A named human decides here. Agents cannot proceed without it." },
  "risk-table": { title: "Risk ranking", text: "The 19 externally reachable elements rank first, with services carried." },
  "split-plan": { title: "Own vs vendor split", text: "216 Rogers-owned elements get a plan; 96 vendor-managed get a ticket." },
  "vendor-ticket": { title: "Vendor ticket draft", text: "Fix version, contract SLA and escalation path, ready to send after approval." },
  "controls-list": { title: "Compensating controls", text: "Close the door first while patching is planned." },
  "lab-results": { title: "Lab results", text: "Fixes are proven on replicas; failure blocks promotion." },
  "change-card": { title: "Change package", text: "Tickets, MOPs, rollback plans and window plan by region." },
  "rollout-waves": { title: "Rollout waves", text: "Canary first, waves after, auto-hold on KPI degradation." },
  "evidence-pack": { title: "Evidence pack", text: "Generated at close for audit and regulatory reporting." },
  "board-brief": { title: "Board summary", text: "Exposure window, time to know, time to compensate, time to remediate, residual risk." },
  "kpi-cards": { title: "Headline KPIs", text: "Today (illustrative) versus AI-assisted." },
  "burndown": { title: "Exposure burn-down", text: "312 to 0 over six days; the 19 externally reachable elements reach 0 at T+1:30." },
  "reality-card": { title: "Public threat intelligence", text: "Real, sourced FBI facts. Everything Rogers-specific in the demo is illustrative." },
  "race-bar": { title: "Attacker clock vs defender clock", text: "Illustrative race: the door is closed 90 minutes before the < 3 hr breakout marker." },
  "attack-outcome": { title: "Attack outcome", text: "Illustrative: attempts blocked; no compromise detected." },
  "peripheral-systems": { title: "Peripheral systems", text: "The side doors AI attackers prefer, tagged “peripheral”." },
  "domain-split": { title: "Split by domain", text: "Wireless, wireline and IT, side by side." },
  "agent-cards": { title: "Agent cards", text: "Stage, purpose, inputs, outputs, tools, checkpoint, guardrails and KPI owned." },
  "arch-sources": { title: "Sources layer", text: "Feeds, scanners, inventory, configs, ServiceNow and NOC alarms." },
  "arch-data": { title: "Data layer", text: "Reuses Rogers' existing Azure data platform plus a network knowledge graph." },
  "arch-agents": { title: "Agents layer", text: "Azure AI Foundry Agent Service, MCP tools, Azure AI Search." },
  "arch-secops": { title: "Security operations", text: "Defender for the IT estate, Sentinel for detection; custom agents for the rest." },
  "arch-human": { title: "Human interface", text: "Teams for alerts, approvals and the war room." },
  "arch-governance": { title: "Governance layer", text: "Entra identities, read-only by default, Purview audit, policy-as-code, registry." },
  "roadmap-phases": { title: "Roadmap phases", text: "30-day POC, then phased rollout." },
  "scenario-timeline": { title: "Scenario timeline", text: "Pick any stage to see the detail below." },
  "swimlane-today": { title: "Today lane", text: "Manual work, spreadsheets and email chains." },
  "swimlane-ai": { title: "AI-assisted lane", text: "An agent per stage plus human checkpoints." },
  "nav": { title: "Navigation", text: "Executive Walkthrough is the main experience; the other tabs let you explore." },
};
