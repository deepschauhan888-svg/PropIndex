import { Vector3 } from "three";

/**
 * Converts geographic coordinates to a Cartesian point on a sphere of
 * the given radius, using the standard spherical-to-Cartesian mapping.
 * Used to place city nodes on the orbit-view globe.
 */
export function latLngToVector3(lat: number, lng: number, radius: number): Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);

  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);

  return new Vector3(x, y, z);
}
