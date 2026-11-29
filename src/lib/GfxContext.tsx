import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { checkCapability, type CapabilityReport } from './capability';

export type Pref = 'auto' | 'lite';
export type Tier = 'checking' | '3d' | 'lite';
interface Gfx {
  pref: Pref; setPref: (p: Pref) => void;
  tier: Tier; report: CapabilityReport | null;
  /** called by the 3D stage when it hits a runtime failure (context lost, slow frames, exception) */
  demote: (why: string) => void;
  note: string;
}
const Ctx = createContext<Gfx>(null as unknown as Gfx);
export const useGfx = () => useContext(Ctx);
const KEY = 'vc-3d-mode';

export function GfxProvider({ children }: { children: ReactNode }) {
  const [pref, setPrefState] = useState<Pref>(() => (localStorage.getItem(KEY) === 'lite' ? 'lite' : 'auto'));
  const [report, setReport] = useState<CapabilityReport | null>(null);
  const [demoted, setDemoted] = useState<string | null>(null);

  useEffect(() => {
    if (pref === 'lite') return; // never even touch WebGL in Lite
    let alive = true;
    checkCapability().then((r) => alive && setReport(r));
    return () => { alive = false; };
  }, [pref]);

  const setPref = useCallback((p: Pref) => {
    localStorage.setItem(KEY, p); setDemoted(null); setPrefState(p);
  }, []);

  const tier: Tier = pref === 'lite' || demoted ? 'lite' : !report ? 'checking' : report.ok ? '3d' : 'lite';
  const note =
    pref === 'lite' ? 'Lite mode (manual)'
    : demoted ? `Lite — ${demoted}`
    : !report ? 'Checking graphics…'
    : report.ok ? `3D on — ${report.reason}` : `Lite — ${report.reason}`;

  const value = useMemo(() => ({ pref, setPref, tier, report, demote: setDemoted, note }), [pref, setPref, tier, report, note]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
