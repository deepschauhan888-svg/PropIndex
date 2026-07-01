/**
 * India geographic data for the hero visualization.
 *
 * COORDINATE SYSTEM
 * -----------------
 * All scene positions are derived from geographic coordinates using an
 * equirectangular projection centred on India:
 *
 *   x = (lng − CENTER_LNG) × SCALE
 *   y = (lat − CENTER_LAT) × SCALE
 *
 * This maps to the Three.js XY plane, extruded along +Z.
 *
 * WINDING ORDER
 * -------------
 * INDIA_BOUNDARY_COORDS traces the perimeter counterclockwise when
 * viewed from +Z (east along northern border → south down east coast →
 * west across the south → north up west coast). This is required so
 * THREE.Shape produces front-face normals pointing toward the camera.
 */

/** Scene units per degree of lat/lng. */
export const GEO_SCALE = 0.115;
/** Longitude of scene origin (roughly India's centroid). */
export const CENTER_LNG = 82;
/** Latitude of scene origin. */
export const CENTER_LAT = 22;
/** Z-depth of the extruded India shape (thin, premium). */
export const EXTRUDE_DEPTH = 0.1;

/** Convert geographic coordinates to scene XY. */
export function project(lng: number, lat: number): [number, number] {
  return [(lng - CENTER_LNG) * GEO_SCALE, (lat - CENTER_LAT) * GEO_SCALE];
}

/**
 * Simplified India boundary — ~80 points, counterclockwise winding.
 * Tuple format: [longitude, latitude].
 * The outline captures all landmark features: Kashmir horn, Kathiawar
 * peninsula, Cape Comorin south tip, and the Northeast states bulge.
 */
export const INDIA_BOUNDARY_COORDS: [number, number][] = [
  // ── Northern border: west → east ──────────────────────────────────
  [74.3, 31.8],
  [76.0, 33.0],
  [78.0, 34.5],
  [80.0, 30.5],
  [82.0, 29.8],
  [84.0, 28.5],
  [86.5, 27.5],
  [88.0, 27.7],
  [89.5, 27.2],
  [91.0, 27.0],
  [92.5, 27.5],
  [94.0, 29.0],
  [96.0, 29.5],
  [97.3, 27.8], // Easternmost — Arunachal

  // ── Northeast states descending south ─────────────────────────────
  [96.5, 27.0],
  [95.5, 27.0],
  [94.5, 26.5],
  [94.0, 24.5],
  [93.5, 24.5],
  [92.8, 23.8],
  [92.3, 24.0],
  [91.7, 23.5],
  [91.0, 24.0],
  [90.0, 23.5],
  [89.8, 22.5],
  [89.0, 22.0],
  [88.6, 22.5],
  [88.0, 21.5],
  [87.5, 21.8],
  [87.0, 21.2],

  // ── East coast: south to Cape Comorin ─────────────────────────────
  [86.5, 20.5],
  [85.5, 20.0],
  [85.0, 19.5],
  [84.5, 19.0],
  [83.8, 18.5],
  [83.0, 18.0],
  [82.0, 17.5],
  [81.0, 16.5],
  [80.4, 15.5],
  [80.3, 14.5],
  [80.2, 13.5],
  [80.2, 12.5],
  [80.0, 11.5],
  [79.8, 10.5],
  [79.5, 9.5],
  [80.3, 8.1], // Cape Comorin — southernmost point

  // ── West coast: north from the tip ────────────────────────────────
  [78.0, 8.3],
  [77.5, 8.5],
  [76.5, 8.9],
  [76.5, 9.5],
  [76.5, 10.5],
  [76.0, 11.0],
  [75.5, 12.0],
  [74.8, 13.5],
  [74.0, 14.8],
  [73.8, 15.5],
  [73.5, 16.5],
  [73.2, 17.5],
  [73.0, 18.0],
  [72.8, 19.0], // Mumbai coast
  [73.0, 20.5], // Gulf of Khambhat south

  // ── Kathiawar (Saurashtra) peninsula ──────────────────────────────
  [72.5, 20.8],
  [72.3, 21.5],
  [72.0, 22.0], // Gulf of Khambhat west
  [71.0, 21.8],
  [70.0, 21.2], // Kathiawar southwestern tip
  [69.5, 21.8],
  [69.0, 22.5],
  [68.7, 23.0], // Gulf of Kutch
  [68.2, 23.5], // Kutch coast

  // ── Gujarat north coast → Rajasthan → J&K ─────────────────────────
  [68.1, 25.0],
  [68.0, 28.5], // Rajasthan western border
  [68.1, 30.0],
  [68.5, 32.0],
  [69.0, 33.5],
  [70.5, 35.5],
  [71.5, 36.5],
  [72.5, 37.0],
  [74.0, 37.5], // Northern Kashmir
  [75.5, 36.5],
  [76.5, 35.5],
  [75.0, 34.0],
  [74.3, 31.8], // Close back to start
];

/** Projected shape points for THREE.Shape — derived from boundary. */
export const INDIA_SHAPE_POINTS: [number, number][] = INDIA_BOUNDARY_COORDS.map(
  ([lng, lat]) => project(lng, lat)
);

// ─── City dataset ──────────────────────────────────────────────────────────

export interface CityGeoData {
  id: string;
  name: string;
  tagline: string;
  metric: string;
  lat: number;
  lng: number;
  /** Pre-projected scene X position (on top of extruded India face). */
  sceneX: number;
  /** Pre-projected scene Y position. */
  sceneY: number;
  /** Market strength 0–1, drives glow intensity. */
  strength: number;
  /** YoY price growth %, drives pulse color. */
  yoyGrowth: number;
}

export const INDIA_CITIES: CityGeoData[] = [
  {
    id: "delhi-ncr",
    name: "Delhi NCR",
    tagline: "India's Largest Metro",
    metric: "Demand Index 118.4 · Up 6.2 QoQ",
    lat: 28.6,
    lng: 77.2,
    sceneX: project(77.2, 28.6)[0],
    sceneY: project(77.2, 28.6)[1],
    strength: 0.9,
    yoyGrowth: 11.6,
  },
  {
    id: "mumbai",
    name: "Mumbai",
    tagline: "India's Financial Capital",
    metric: "Price Growth +14.2% YoY",
    lat: 19.1,
    lng: 72.9,
    sceneX: project(72.9, 19.1)[0],
    sceneY: project(72.9, 19.1)[1],
    strength: 0.95,
    yoyGrowth: 14.2,
  },
  {
    id: "bengaluru",
    name: "Bengaluru",
    tagline: "India's Technology Capital",
    metric: "Demand Index +13.1% YoY",
    lat: 13.0,
    lng: 77.6,
    sceneX: project(77.6, 13.0)[0],
    sceneY: project(77.6, 13.0)[1],
    strength: 0.88,
    yoyGrowth: 13.1,
  },
  {
    id: "hyderabad",
    name: "Hyderabad",
    tagline: "The Rising Megacity",
    metric: "Supply Growth +12.4% YoY",
    lat: 17.4,
    lng: 78.5,
    sceneX: project(78.5, 17.4)[0],
    sceneY: project(78.5, 17.4)[1],
    strength: 0.82,
    yoyGrowth: 12.4,
  },
  {
    id: "pune",
    name: "Pune",
    tagline: "The Emerging Hub",
    metric: "Price Growth +9.8% YoY",
    lat: 18.5,
    lng: 73.9,
    sceneX: project(73.9, 18.5)[0],
    sceneY: project(73.9, 18.5)[1],
    strength: 0.78,
    yoyGrowth: 9.8,
  },
  {
    id: "chennai",
    name: "Chennai",
    tagline: "The Southern Gateway",
    metric: "Demand Index +7.9% YoY",
    lat: 13.1,
    lng: 80.3,
    sceneX: project(80.3, 13.1)[0],
    sceneY: project(80.3, 13.1)[1],
    strength: 0.7,
    yoyGrowth: 7.9,
  },
  {
    id: "ahmedabad",
    name: "Ahmedabad",
    tagline: "The Growth Frontier",
    metric: "Price Growth +8.6% YoY",
    lat: 23.0,
    lng: 72.6,
    sceneX: project(72.6, 23.0)[0],
    sceneY: project(72.6, 23.0)[1],
    strength: 0.65,
    yoyGrowth: 8.6,
  },
  {
    id: "kolkata",
    name: "Kolkata",
    tagline: "The Eastern Anchor",
    metric: "Supply Index +5.4% YoY",
    lat: 22.6,
    lng: 88.4,
    sceneX: project(88.4, 22.6)[0],
    sceneY: project(88.4, 22.6)[1],
    strength: 0.6,
    yoyGrowth: 5.4,
  },
];

/**
 * City pairs to connect with network lines.
 * Represents major investment corridors and economic linkages.
 */
export const CITY_CONNECTIONS: [string, string][] = [
  ["delhi-ncr", "mumbai"],
  ["delhi-ncr", "kolkata"],
  ["delhi-ncr", "ahmedabad"],
  ["delhi-ncr", "bengaluru"],
  ["mumbai", "pune"],
  ["mumbai", "ahmedabad"],
  ["mumbai", "bengaluru"],
  ["bengaluru", "hyderabad"],
  ["bengaluru", "chennai"],
  ["hyderabad", "chennai"],
];
