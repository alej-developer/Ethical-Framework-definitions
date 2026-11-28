/**
 * Generates static pre-projected Natural Earth SVG path geometries for WorldMapDashboardComponent.
 * Source: world-atlas (Natural Earth 110m base + 50m small islands & archipelagos, Public Domain).
 * Projection: Natural Earth I (Savric et al., 2011), clipped to populated latitudes [-58°, +84°].
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { feature } from "topojson-client";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const frontendDir = path.resolve(__dirname, "..");

const topo110 = JSON.parse(
  fs.readFileSync(path.join(frontendDir, "node_modules/world-atlas/countries-110m.json"), "utf8"),
);
const topo50 = JSON.parse(
  fs.readFileSync(path.join(frontendDir, "node_modules/world-atlas/countries-50m.json"), "utf8"),
);

const fc110 = feature(topo110, topo110.objects.countries);
const fc50 = feature(topo50, topo50.objects.countries);

// ISO 3166-1 numeric -> application territory ID
const ISO_TO_TERRITORY = new Map([
  ["124", "CA"],
  ["840", "US"],
  ["170", "CO"],
  ["604", "PE"],
  ["076", "BR"],
  ["152", "CL"],
  ["826", "UK"],
  ["724", "ES"],
  ["756", "CH"],
  ["380", "IT"],
  ["566", "NG"],
  ["646", "RW"],
  ["404", "KE"],
  ["710", "ZA"],
  ["356", "IN"],
  ["156", "CN"],
  ["410", "KR"],
  ["392", "JP"],
  ["158", "TW"],
  ["702", "SG"],
  ["036", "AU"],
  ["554", "NZ"],
  // Remaining 25 EU Member States -> EU
  ["040", "EU"], // Austria
  ["056", "EU"], // Belgium
  ["100", "EU"], // Bulgaria
  ["191", "EU"], // Croatia
  ["196", "EU"], // Cyprus
  ["203", "EU"], // Czechia
  ["208", "EU"], // Denmark
  ["233", "EU"], // Estonia
  ["246", "EU"], // Finland
  ["250", "EU"], // France
  ["276", "EU"], // Germany
  ["300", "EU"], // Greece
  ["348", "EU"], // Hungary
  ["372", "EU"], // Ireland
  ["428", "EU"], // Latvia
  ["440", "EU"], // Lithuania
  ["442", "EU"], // Luxembourg
  ["470", "EU"], // Malta
  ["528", "EU"], // Netherlands
  ["616", "EU"], // Poland
  ["620", "EU"], // Portugal
  ["642", "EU"], // Romania
  ["703", "EU"], // Slovakia
  ["705", "EU"], // Slovenia
  ["752", "EU"], // Sweden
]);

// Curated label anchor points [lon, lat] for clean non-overlapping territory badges
const LABEL_COORDS = {
  CA: [-106, 58],
  US: [-98, 39],
  CO: [-73, 4],
  PE: [-75, -10],
  BR: [-52, -12],
  CL: [-71, -33],
  UK: [-3, 55],
  EU: [13, 50],
  ES: [-4, 40],
  CH: [8.2, 46.8],
  IT: [12.5, 42.5],
  NG: [8, 9],
  RW: [30, -2],
  KE: [38, 1],
  ZA: [24, -29],
  IN: [79, 22],
  CN: [104, 35],
  KR: [128, 36],
  JP: [139, 37],
  TW: [121, 23.5],
  SG: [103.8, 1.35],
  AU: [134, -25],
  NZ: [172, -42],
};

// Natural Earth I projection (Savric et al., 2011)
function projectNE1(lonDeg, latDeg) {
  const lon = (lonDeg * Math.PI) / 180;
  const lat = (Math.max(-58, Math.min(84, latDeg)) * Math.PI) / 180;
  const phi2 = lat * lat;
  const phi4 = phi2 * phi2;
  const x =
    lon *
    (0.8707 -
      0.131979 * phi2 -
      0.013791 * phi4 +
      0.003971 * phi4 * phi2 -
      0.001529 * phi4 * phi4);
  const y =
    lat *
    (1.007226 +
      0.015085 * phi2 -
      0.044475 * phi4 +
      0.028874 * phi4 * phi2 -
      0.005916 * phi4 * phi4);

  // Map Natural Earth bounds to SVG viewBox 1000 x 470
  const scale = 178;
  const cx = 500;
  const cy = 262;
  return [+(cx + x * scale).toFixed(1), +(cy - y * scale).toFixed(1)];
}

function ringToPath(ring) {
  if (!ring || ring.length < 3) return "";
  let d = "";
  let prevX = null;
  let prevY = null;
  for (let i = 0; i < ring.length; i++) {
    const [lon, lat] = ring[i];
    const [x, y] = projectNE1(lon, lat);
    if (i === 0) {
      d += `M${x},${y}`;
      prevX = x;
      prevY = y;
    } else if (Math.abs(x - prevX) >= 0.4 || Math.abs(y - prevY) >= 0.4) {
      d += `L${x},${y}`;
      prevX = x;
      prevY = y;
    }
  }
  return d ? `${d}Z` : "";
}

function geometryToPath(geom) {
  if (!geom) return "";
  const parts = [];
  if (geom.type === "Polygon") {
    for (const ring of geom.coordinates) {
      const p = ringToPath(ring);
      if (p) parts.push(p);
    }
  } else if (geom.type === "MultiPolygon") {
    for (const poly of geom.coordinates) {
      for (const ring of poly) {
        const p = ringToPath(ring);
        if (p) parts.push(p);
      }
    }
  }
  return parts.join("");
}

// Merge 110m base with missing islands/microstates from 50m (excluding Antarctica 010)
const seenIds = new Set();
const allFeatures = [];

for (const feat of fc110.features) {
  const id = feat.id ? String(feat.id).padStart(3, "0") : "";
  if (id === "010") continue; // Skip Antarctica
  if (id) seenIds.add(id);
  allFeatures.push({ id, name: feat.properties?.name ?? "", geometry: feat.geometry });
}

for (const feat of fc50.features) {
  const id = feat.id ? String(feat.id).padStart(3, "0") : "";
  if (!id || id === "010" || seenIds.has(id)) continue;
  seenIds.add(id);
  allFeatures.push({ id, name: feat.properties?.name ?? "", geometry: feat.geometry });
}

const backdropPaths = [];
const territoryPaths = {};

for (const feat of allFeatures) {
  const d = geometryToPath(feat.geometry);
  if (!d) continue;
  const territoryId = ISO_TO_TERRITORY.get(feat.id);
  if (territoryId) {
    if (!territoryPaths[territoryId]) territoryPaths[territoryId] = [];
    territoryPaths[territoryId].push(d);
  } else {
    backdropPaths.push(d);
  }
}

const territoryGeometries = {};
for (const [tid, [lon, lat]] of Object.entries(LABEL_COORDS)) {
  const [labelX, labelY] = projectNE1(lon, lat);
  territoryGeometries[tid] = {
    path: (territoryPaths[tid] || []).join(""),
    labelX,
    labelY,
  };
}

const outPath = path.join(frontendDir, "src/data/world_map_natural_earth.ts");
fs.mkdirSync(path.dirname(outPath), { recursive: true });

const content = `/**
 * Auto-generated Natural Earth cartography (110m base + 50m Caribbean & world islands, Public Domain).
 * Projection: Natural Earth I (viewBox 0 0 1000 470). Regenerate via \`node scripts/generate_world_map.mjs\`.
 */

export interface TerritoryGeometry {
  path: string;
  labelX: number;
  labelY: number;
}

export const WORLD_BACKDROP_PATHS: readonly string[] = ${JSON.stringify(backdropPaths)};

export const TERRITORY_GEOMETRIES: Readonly<Record<string, TerritoryGeometry>> = ${JSON.stringify(territoryGeometries)};
`;

fs.writeFileSync(outPath, content, "utf8");
console.log(
  `Generated ${outPath}: ${backdropPaths.length} backdrop countries/islands, ${Object.keys(territoryGeometries).length} interactive territories, ${(Buffer.byteLength(content) / 1024).toFixed(1)} KB`,
);
