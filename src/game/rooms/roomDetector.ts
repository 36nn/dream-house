import { RoomData, Vec2, WallSegment } from '../../types/game';

const EPS = 0.05;

function keyOf(pt: Vec2): string {
  return `${Math.round(pt[0] / EPS) * EPS}_${Math.round(pt[1] / EPS) * EPS}`;
}

function polygonSignedArea(poly: Vec2[]): number {
  let area = 0;
  for (let i = 0; i < poly.length; i++) {
    const [x1, y1] = poly[i];
    const [x2, y2] = poly[(i + 1) % poly.length];
    area += x1 * y2 - x2 * y1;
  }
  return area / 2;
}

function polygonCentroid(poly: Vec2[]): Vec2 {
  let cx = 0;
  let cy = 0;
  for (const [x, y] of poly) {
    cx += x;
    cy += y;
  }
  return [cx / poly.length, cy / poly.length];
}

function canonicalPolygonSignature(poly: Vec2[]): string {
  const keys = poly.map(keyOf);
  let minIdx = 0;
  for (let i = 1; i < keys.length; i++) {
    if (keys[i] < keys[minIdx]) minIdx = i;
  }
  const rotated = [...keys.slice(minIdx), ...keys.slice(0, minIdx)];
  return rotated.join('|');
}

/**
 * Planar face detection using half-edges: extracts minimal enclosed room polygons
 * formed by connected walls, preserving previous room customization where centroids match.
 */
export function detectRoomsFromWalls(
  walls: WallSegment[],
  existingRooms: RoomData[],
  floorIndex = 0
): RoomData[] {
  const floorWalls = walls.filter((w) => w.floorIndex === floorIndex);
  if (floorWalls.length < 3) return [];

  // Build vertex map
  const vertices = new Map<string, Vec2>();
  const adjacency = new Map<string, { to: string; angle: number }[]>();

  const ensureVertex = (pt: Vec2): string => {
    const k = keyOf(pt);
    if (!vertices.has(k)) {
      vertices.set(k, [Math.round(pt[0] * 100) / 100, Math.round(pt[1] * 100) / 100]);
      adjacency.set(k, []);
    }
    return k;
  };

  // Also split walls at any T-junctions where another wall's endpoint lies on the segment
  const allPoints: Vec2[] = [];
  for (const w of floorWalls) {
    allPoints.push(w.start, w.end);
  }

  const edges: [Vec2, Vec2][] = [];
  for (const w of floorWalls) {
    const ax = w.start[0];
    const az = w.start[1];
    const bx = w.end[0];
    const bz = w.end[1];
    const dx = bx - ax;
    const dz = bz - az;
    const lenSq = dx * dx + dz * dz;
    if (lenSq < 1e-4) continue;

    const splits: { t: number; pt: Vec2 }[] = [
      { t: 0, pt: w.start },
      { t: 1, pt: w.end },
    ];

    for (const p of allPoints) {
      const t = ((p[0] - ax) * dx + (p[1] - az) * dz) / lenSq;
      if (t > 0.02 && t < 0.98) {
        const px = ax + t * dx;
        const pz = az + t * dz;
        if (Math.hypot(p[0] - px, p[1] - pz) < 0.12) {
          splits.push({ t, pt: [px, pz] });
        }
      }
    }

    splits.sort((a, b) => a.t - b.t);
    for (let i = 0; i < splits.length - 1; i++) {
      if (splits[i + 1].t - splits[i].t > 0.01) {
        edges.push([splits[i].pt, splits[i + 1].pt]);
      }
    }
  }

  const edgeSet = new Set<string>();
  for (const [p1, p2] of edges) {
    const k1 = ensureVertex(p1);
    const k2 = ensureVertex(p2);
    if (k1 === k2) continue;
    const pairKey = k1 < k2 ? `${k1}|${k2}` : `${k2}|${k1}`;
    if (edgeSet.has(pairKey)) continue;
    edgeSet.add(pairKey);

    const v1 = vertices.get(k1)!;
    const v2 = vertices.get(k2)!;
    adjacency.get(k1)!.push({ to: k2, angle: Math.atan2(v2[1] - v1[1], v2[0] - v1[0]) });
    adjacency.get(k2)!.push({ to: k1, angle: Math.atan2(v1[1] - v2[1], v1[0] - v2[0]) });
  }

  // Sort outgoing half-edges CCW by angle
  for (const list of adjacency.values()) {
    list.sort((a, b) => a.angle - b.angle);
  }

  const visitedHalfEdges = new Set<string>();
  const faces: Vec2[][] = [];

  for (const [u, neighbors] of adjacency.entries()) {
    for (const edge of neighbors) {
      const startKey = `${u}->${edge.to}`;
      if (visitedHalfEdges.has(startKey)) continue;

      const cycle: Vec2[] = [];
      let currU = u;
      let currV = edge.to;
      let steps = 0;

      while (steps < 40) {
        const hk = `${currU}->${currV}`;
        if (visitedHalfEdges.has(hk)) break;
        visitedHalfEdges.add(hk);
        cycle.push(vertices.get(currU)!);

        const nextList = adjacency.get(currV);
        if (!nextList || nextList.length === 0) break;

        // Find incoming edge (currV -> currU) and take the next clockwise edge (previous in CCW list)
        const revIdx = nextList.findIndex((n) => n.to === currU);
        if (revIdx === -1) break;
        const nextIdx = (revIdx - 1 + nextList.length) % nextList.length;
        const nextW = nextList[nextIdx].to;

        currU = currV;
        currV = nextW;
        steps++;

        if (currU === u && currV === edge.to) {
          if (cycle.length >= 3) {
            faces.push(cycle);
          }
          break;
        }
      }
    }
  }

  // Filter interior faces (positive signed area in XZ plane, reasonable size)
  const seenSigs = new Set<string>();
  const detected: RoomData[] = [];
  const defaultNames = ['Living Room', 'Bedroom', 'Kitchen', 'Dining Room', 'Studio', 'Bath'];

  for (const poly of faces) {
    const signedArea = polygonSignedArea(poly);
    // Keep only CCW interior cycles (exclude outer unbounded face which has negative area)
    if (signedArea <= 0.5 || signedArea > 600) continue;
    const sig = canonicalPolygonSignature(poly);
    if (seenSigs.has(sig)) continue;
    seenSigs.add(sig);

    const centroid = polygonCentroid(poly);
    // Try to match an existing room close to this centroid
    const matched = existingRooms.find(
      (r) =>
        r.floorIndex === floorIndex &&
        Math.hypot(r.centroid[0] - centroid[0], r.centroid[1] - centroid[1]) < 1.2
    );

    detected.push({
      id: matched?.id ?? `room_${floorIndex}_${detected.length + 1}_${sig.slice(0, 6)}`,
      floorIndex,
      name: matched?.name ?? defaultNames[detected.length % defaultNames.length],
      polygon: poly,
      area: Math.round(signedArea * 10) / 10,
      centroid,
      floorMaterialId: matched?.floorMaterialId ?? 'floor_herringbone_honey',
      floorColor: matched?.floorColor ?? '#C78A5B',
    });
  }

  return detected;
}
