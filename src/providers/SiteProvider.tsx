"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { DEFAULT_NEED } from "@/content/services";
import { isCalm } from "@/lib/motion";

interface PricingState {
  monthly: boolean;
  /** Whether the latest change should play the swap animation. */
  animate: boolean;
}

interface SiteContextValue {
  /** The service pre-selected in the booking form. */
  need: string;
  setNeed: (need: string) => void;
  pricing: PricingState;
  setMonthly: (monthly: boolean, options?: { animate?: boolean }) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

/** Page-wide state shared by links, the pricing toggle and the booking form. */
export function SiteProvider({ children }: { children: ReactNode }) {
  const [need, setNeed] = useState(DEFAULT_NEED);
  const [pricing, setPricing] = useState<PricingState>({ monthly: false, animate: false });
  const [menuOpen, setMenuOpen] = useState(false);

  const setMonthly = useCallback((monthly: boolean, options?: { animate?: boolean }) => {
    setPricing({ monthly, animate: Boolean(options?.animate) && !isCalm() });
  }, []);

  const value = useMemo(
    () => ({ need, setNeed, pricing, setMonthly, menuOpen, setMenuOpen }),
    [need, pricing, setMonthly, menuOpen],
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside <SiteProvider>");
  return ctx;
}
