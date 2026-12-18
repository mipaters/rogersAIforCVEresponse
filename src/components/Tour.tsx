import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, ReactNode } from "react";
import { tour } from "../data/scenario";

interface StartOpts { backLabel?: string; onBack?: () => void }
interface TourApi { start: (ids: string[], opts?: StartOpts) => void; active: boolean; tourPage: () => void }

const Ctx = createContext<TourApi>({ start: () => {}, active: false, tourPage: () => {} });
export const useTour = () => useContext(Ctx);

const find = (id: string) => document.querySelector<HTMLElement>(`[data-tour-id="${id}"]`);
const visible = (el: HTMLElement | null) => !!el && el.getBoundingClientRect().width > 0;

export function TourProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [idx, setIdx] = useState(0);
  const [opts, setOpts] = useState<StartOpts>({});
  const [rect, setRect] = useState<DOMRect | null>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const active = ids.length > 0;

  const start = useCallback((list: string[], o: StartOpts = {}) => {
    const present = list.filter((i) => visible(find(i)));
    if (!present.length) return;
    setIds(present); setIdx(0); setOpts(o);
  }, []);

  const tourPage = useCallback(() => {
    const all = Array.from(document.querySelectorAll<HTMLElement>("main [data-tour-id], header [data-tour-id]"))
      .map((e) => e.dataset.tourId as string)
      .filter((i, p, a) => tour[i] && a.indexOf(i) === p);
    start(all);
  }, [start]);

  const close = () => { setIds([]); setRect(null); };
  const id = ids[idx];

  useLayoutEffect(() => {
    if (!id) return;
    const el = find(id);
    if (!el) return;
    el.scrollIntoView({ block: "center", behavior: "auto" });
    const measure = () => setRect(el.getBoundingClientRect());
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    const t = setTimeout(measure, 120);
    return () => { window.removeEventListener("resize", measure); window.removeEventListener("scroll", measure, true); clearTimeout(t); };
  }, [id]);

  useEffect(() => { if (id) nextRef.current?.focus(); }, [id, rect === null]);

  const last = idx === ids.length - 1;
  const go = (d: number) => {
    const n = idx + d;
    if (n < 0) return;
    if (n >= ids.length) close(); else setIdx(n);
  };

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else return;
      e.stopPropagation();
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  });

  const info = id ? tour[id] ?? { title: id, text: "" } : null;
  const pad = 6;
  let style: React.CSSProperties = { display: "none" };
  let callout: React.CSSProperties = { visibility: "hidden" };
  if (rect) {
    style = { top: rect.top - pad, left: rect.left - pad, width: rect.width + pad * 2, height: rect.height + pad * 2 };
    const w = 340;
    const below = window.innerHeight - rect.bottom > 190;
    const top = below ? rect.bottom + 14 : Math.max(12, rect.top - 14 - 170);
    const left = Math.min(Math.max(12, rect.left), window.innerWidth - w - 12);
    callout = { top: Math.min(top, window.innerHeight - 190), left, width: w };
  }

  return (
    <Ctx.Provider value={{ start, active, tourPage }}>
      {children}
      {active && info && (
        <div className="tour-root">
          <div className="tour-block" onClick={close} />
          <div className="tour-hole" style={style} />
          <div className="tour-callout" style={callout} role="dialog" aria-label={info.title}>
            <div className="tour-count">{idx + 1} / {ids.length}</div>
            <h3>{info.title}</h3>
            <p>{info.text}</p>
            <div className="tour-actions">
              <button className="btn ghost" onClick={close}>Close</button>
              {idx > 0 && <button className="btn ghost" onClick={() => go(-1)}>Back</button>}
              <button className="btn primary" ref={nextRef} onClick={() => go(1)}>{last ? "Done" : "Next"}</button>
              {last && opts.onBack && (
                <button className="btn dark" onClick={() => { close(); opts.onBack!(); }}>{opts.backLabel ?? "Back to walkthrough"}</button>
              )}
            </div>
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}
