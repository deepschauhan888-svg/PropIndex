/**
 * Domain types shared across the Aura frontend.
 * These model the world's data shape — not UI state.
 */

export interface CityNode {
  /** Stable identifier, used as a React key and lookup key. */
  id: string;
  /** Display name, e.g. "Mumbai". */
  name: string;
  /** Latitude in degrees. */
  lat: number;
  /** Longitude in degrees. */
  lng: number;
  /** Relative market strength, 0–1. Drives node size and glow intensity. */
  strength: number;
  /** Year-over-year price growth, as a percentage. Drives pulse color temperature. */
  yoyGrowth: number;
}

export interface NationalMetric {
  id: string;
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down" | "flat";
  description: string;
}

export type CameraStage = "orbit" | "approach" | "surface";

/**
 * Hover context value shared between the R3F canvas and DOM components.
 * The city id that is currently under the pointer, or null when idle.
 */
export interface HoverContextValue {
  hoveredCityId: string | null;
  setHoveredCityId: (id: string | null) => void;
}
