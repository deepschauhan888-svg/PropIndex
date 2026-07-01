"use client";

import { useMemo, useEffect } from "react";
import {
  QuadraticBezierCurve3,
  BufferGeometry,
  LineBasicMaterial,
  Line,
  Vector3,
} from "three";
import { INDIA_CITIES, CITY_CONNECTIONS, EXTRUDE_DEPTH, type CityGeoData } from "@/lib/india-geo";

const LINE_Z = EXTRUDE_DEPTH + 0.06;
const ARC_LIFT = 0.22; // how far the midpoint lifts above the surface

// Build a stable city lookup map
const cityById = Object.fromEntries(INDIA_CITIES.map((c) => [c.id, c]));

function buildLine(from: CityGeoData, to: CityGeoData): Line {
  const start = new Vector3(from.sceneX, from.sceneY, LINE_Z);
  const end = new Vector3(to.sceneX, to.sceneY, LINE_Z);
  const mid = new Vector3(
    (start.x + end.x) / 2,
    (start.y + end.y) / 2,
    LINE_Z + ARC_LIFT
  );

  const curve = new QuadraticBezierCurve3(start, mid, end);
  const points = curve.getPoints(48);
  const geometry = new BufferGeometry().setFromPoints(points);

  const material = new LineBasicMaterial({
    color: "#d4af6a",
    transparent: true,
    opacity: 0.14,
    depthWrite: false,
  });

  return new Line(geometry, material);
}

/**
 * Renders thin arcing lines between the 10 tracked city-pair corridors.
 * Each line follows a QuadraticBezierCurve3 with the midpoint lifted in
 * Z so it arcs gracefully above the India map surface.
 *
 * Lines use THREE.Line primitives (not Drei's Line component) to keep
 * the bundle lean and avoid drei version-compatibility concerns.
 * Geometries and materials are disposed on unmount.
 */
export function NetworkLines() {
  const lines = useMemo(
    () =>
      CITY_CONNECTIONS.reduce<Line[]>((acc, [fromId, toId]) => {
        const from = cityById[fromId];
        const to = cityById[toId];
        if (from && to) acc.push(buildLine(from, to));
        return acc;
      }, []),
    []
  );

  // Clean up Three.js objects when the component unmounts
  useEffect(
    () => () => {
      lines.forEach((l) => {
        l.geometry.dispose();
        (l.material as LineBasicMaterial).dispose();
      });
    },
    [lines]
  );

  return (
    <>
      {lines.map((line, i) => (
        <primitive key={i} object={line} />
      ))}
    </>
  );
}
