import type { CityNode, NationalMetric } from "@/types";

/**
 * Flagship cities tracked in PropIndex, with approximate coordinates.
 * `strength` and `yoyGrowth` are illustrative placeholders — wire to
 * the real PropIndex feed when the backend lands.
 */
export const CITY_NODES: CityNode[] = [
  { id: "mumbai", name: "Mumbai", lat: 19.076, lng: 72.8777, strength: 0.95, yoyGrowth: 14.2 },
  { id: "delhi-ncr", name: "Delhi NCR", lat: 28.6139, lng: 77.209, strength: 0.9, yoyGrowth: 11.6 },
  { id: "bengaluru", name: "Bengaluru", lat: 12.9716, lng: 77.5946, strength: 0.88, yoyGrowth: 13.1 },
  { id: "pune", name: "Pune", lat: 18.5204, lng: 73.8567, strength: 0.78, yoyGrowth: 9.8 },
  { id: "hyderabad", name: "Hyderabad", lat: 17.385, lng: 78.4867, strength: 0.82, yoyGrowth: 12.4 },
  { id: "chennai", name: "Chennai", lat: 13.0827, lng: 80.2707, strength: 0.7, yoyGrowth: 7.9 },
  { id: "kolkata", name: "Kolkata", lat: 22.5726, lng: 88.3639, strength: 0.6, yoyGrowth: 5.4 },
  { id: "ahmedabad", name: "Ahmedabad", lat: 23.0225, lng: 72.5714, strength: 0.65, yoyGrowth: 8.6 },
];

export const NATIONAL_METRICS: NationalMetric[] = [
  {
    id: "avg-growth",
    label: "Average price growth",
    value: "+10.8%",
    delta: "+1.4pp QoQ",
    trend: "up",
    description: "Year-over-year residential price movement, national average across tracked cities.",
  },
  {
    id: "demand-index",
    label: "Demand index",
    value: "118.4",
    delta: "+6.2 QoQ",
    trend: "up",
    description: "Composite buyer-inquiry and transaction-velocity index, base 100 = 2021.",
  },
  {
    id: "supply-index",
    label: "Supply index",
    value: "104.1",
    delta: "-2.1 QoQ",
    trend: "down",
    description: "New project launches and active inventory, base 100 = 2021.",
  },
  {
    id: "avg-ticket-size",
    label: "Average ticket size",
    value: "₹82.6L",
    delta: "+3.9% YoY",
    trend: "up",
    description: "Median transacted value across all tracked configurations.",
  },
];
