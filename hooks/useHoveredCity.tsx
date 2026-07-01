"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import type { HoverContextValue } from "@/types";

const HoverContext = createContext<HoverContextValue>({
  hoveredCityId: null,
  setHoveredCityId: () => {},
});

/**
 * Must wrap both <HeroText> (DOM) and <AuraScene> (Canvas) so that
 * pointer events fired inside the R3F tree can update state read by
 * regular React components outside it. React context crosses the
 * Canvas boundary correctly because the Canvas is still part of the
 * same React component tree.
 */
export function HoverProvider({ children }: { children: ReactNode }) {
  const [hoveredCityId, setHoveredCityIdRaw] = useState<string | null>(null);

  const setHoveredCityId = useCallback((id: string | null) => {
    setHoveredCityIdRaw(id);
  }, []);

  return (
    <HoverContext.Provider value={{ hoveredCityId, setHoveredCityId }}>
      {children}
    </HoverContext.Provider>
  );
}

/** Access hover state from any component inside or outside the canvas. */
export function useHoveredCity() {
  return useContext(HoverContext);
}
