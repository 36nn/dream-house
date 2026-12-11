import { RoomData, Vec2, WallSegment } from '../../types/game';

const MERGE_DIST = 0.35;

function dist(a: Vec2, b: Vec2): number {
  return Math.hypot(a[0] - b[0], a[1] - b[1]);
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

function segmentIntersection(
  a: Vec2,
  b: Vec2,
  c: Vec2,
  d: Vec2
): { pt: Vec2; t: number; u: number } | null {
  const rX = b[0] - a[0];
  const rZ = b[1] - a[1];
  const sX = d[0] - c[0];
  const sZ = d[1] - c[1];
  const denom = rX * sZ - rZ * sX;
  if (Math.abs(denom) < 1e-6) return null;

  const qpX = c[0] - a[0];
  const qpZ = c[1] - a[1];
  const t = (qpX * sZ - qpZ * sX) / denom;
  const u = (qpX * rZ - qpZ * rX) / denom;
  if (t >= -0.02 && t <= 1.02 && u >= -0.02 && u <= 1.02) {
    const tc = Math.max(0, Math.min(1, t));
    return {
      pt: [a[0] + tc * rX, a[1] + tc * rZ],
      t: tc,
      u: Math.max(0, Math.min(1, u)),
    };
  }
  return null;
}

/**
 * Robust planar face detector:
 * 1. Clusters nearby wall endpoints (<= 0.35m) so visually touching corners always merge.
 * 2. Splits walls at T-junctions AND crossing intersections.
 * 3. Extracts all minimal enclosed interior room polygons, preserving custom rooms (manual floors).
 */
export function detectRoomsFromWalls(
  walls: WallSegment[],
  existingRooms: RoomData[],
  floorIndex = 0
): RoomData[] {
  // Always keep manually drawn floor slabs (id starts with 'manual_room_')
  const manualRooms = existingRooms.filter(
    (r) => r.floorIndex === floorIndex && r.id.startsWith('manual_room_')
  );

  const floorWalls = walls.filter((w) => w.floorIndex === floorIndex);
  if (floorWalls.length < 3) return manualRooms;

  // Step 1: Collect & cluster all endpoints
  const clusters: Vec2[] = [];
  const snapToCluster = (pt: Vec2): Vec2 => {
    for (const c of clusters) {
      if (dist(c, pt) <= MERGE_DIST) return c;
    }
    const copy: Vec2 = [Math.round(pt[0] * 100) / 100, Math.round(pt[1] * 100) / 100];
    clusters.push(copy);
    return copy;
  };

  const segments: [Vec2, Vec2][] = floorWalls
    .map((w) => [snapToCluster(w.start), snapToCluster(w.end)] as [Vec2, Vec2])
    .filter(([a, b]) => dist(a, b) > 0.15);

  // Step 2: Split segments at T-junctions & crossing intersections
  const splitEdges: [Vec2, Vec2][] = [];
  for (let i = 0; i < segments.length; i++) {
    const [a, b] = segments[i];
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const lenSq = dx * dx + dz * dz;
    if (lenSq < 1e-4) continue;

    const splits: { t: number; pt: Vec2 }[] = [
      { t: 0, pt: a },
      { t: 1, pt: b },
    ];

    // Check every other endpoint lying near this segment
    for (const c of clusters) {
      const t = ((c[0] - a[0]) * dx + (c[1] - a[1]) * dz) / lenSq;
      if (t > 0.02 && t < 0.98) {
        const px = a[0] + t * dx;
        const pz = a[1] + t * dz;
        if (Math.hypot(c[0] - px, c[1] - pz) <= MERGE_DIST) {
          splits.push({ t, pt: c });
        }
      }
    }

    // Check intersections with every other segment
    for (let j = 0; j < segments.length; j++) {
      if (i === j) continue;
      const hit = segmentIntersection(a, b, segments[j][0], segments[j][1]);
      if (hit && hit.t > 0.02 && hit.t < 0.98) {
        splits.push({ t: hit.t, pt: snapToCluster(hit.pt) });
      }
    }

    splits.sort((p, q) => p.t - q.t);
    for (let k = 0; k < splits.length - 1; k++) {
      if (dist(splits[k].pt, splits[k + 1].pt) > 0.08) {
        splitEdges.push([splits[k].pt, splits[k + 1].pt]);
      }
    }
  }

  // Step 3: Build integer-indexed planar graph
  const nodeCoords: Vec2[] = [];
  const getNodeId = (pt: Vec2): number => {
    for (let i = 0; i < nodeCoords.length; i++) {
      if (dist(nodeCoords[i], pt) <= MERGE_DIST) return i;
    }
    nodeCoords.push(pt);
    return nodeCoords.length - 1;
  };

  const adjacency = new Map<number, { to: number; angle: number }[]>();
  const edgeSet = new Set<string>();

  for (const [p1, p2] of splitEdges) {
    const u = getNodeId(p1);
    const v = getNodeId(p2);
    if (u === v) continue;
    const key = u < v ? `${u}|${v}` : `${v}|${u}`;
    if (edgeSet.has(key)) continue;
    edgeSet.add(key);

    if (!adjacency.has(u)) adjacency.set(u, []);
    if (!adjacency.has(v)) adjacency.set(v, []);

    const cu = nodeCoords[u];
    const cv = nodeCoords[v];
    adjacency.get(u)!.push({ to: v, angle: Math.atan2(cv[1] - cu[1], cv[0] - cu[0]) });
    adjacency.get(v)!.push({ to: u, angle: Math.atan2(cu[1] - cv[1], cu[0] - cv[0]) });
  }

  for (const list of adjacency.values()) {
    list.sort((a, b) => a.angle - b.angle);
  }

  // Step 4: Walk minimal faces via half-edges
  const visited = new Set<string>();
  const faces: { ids: number[]; poly: Vec2[] }[] = [];

  for (const [u, neighbors] of adjacency.entries()) {
    for (const edge of neighbors) {
      const startKey = `${u}->${edge.to}`;
      if (visited.has(startKey)) continue;

      const ids: number[] = [];
      let currU = u;
      let currV = edge.to;
      let steps = 0;

      while (steps < 50) {
        const hk = `${currU}->${currV}`;
        if (visited.has(hk)) break;
        visited.add(hk);
        ids.push(currU);

        const nextList = adjacency.get(currV);
        if (!nextList || nextList.length === 0) break;

        const revIdx = nextList.findIndex((n) => n.to === currU);
        if (revIdx === -1) break;
        const nextIdx = (revIdx - 1 + nextList.length) % nextList.length;
        const nextW = nextList[nextIdx].to;

        currU = currV;
        currV = nextW;
        steps++;

        if (currU === u && currV === edge.to) {
          if (ids.length >= 3) {
            faces.push({ ids, poly: ids.map((id) => nodeCoords[id]) });
          }
          break;
        }
      }
    }
  }

  const seenSigs = new Set<string>();
  const detected: RoomData[] = [];
  const defaultNames = ['Living Room', 'Bedroom', 'Kitchen', 'Dining Room', 'Studio', 'Bath'];

  for (const { ids, poly } of faces) {
    const signedArea = polygonSignedArea(poly);
    // Keep only interior bounded cycles (positive signed area in XZ plane)
    if (signedArea <= 0.4 || signedArea > 600) continue;

    // Canonical cycle signature
    const minId = Math.min(...ids);
    const minIdx = ids.indexOf(minId);
    const sig = [...ids.slice(minIdx), ...ids.slice(0, minIdx)].join('-');
    if (seenSigs.has(sig)) continue;
    seenSigs.add(sig);

    const centroid = polygonCentroid(poly);
    const matched = existingRooms.find(
      (r) =>
        r.floorIndex === floorIndex &&
        !r.id.startsWith('manual_room_') &&
        Math.hypot(r.centroid[0] - centroid[0], r.centroid[1] - centroid[1]) < 1.5
    );

    detected.push({
      id: matched?.id ?? `room_${floorIndex}_${detected.length + 1}_${sig}`,
      floorIndex,
      name: matched?.name ?? defaultNames[detected.length % defaultNames.length],
      polygon: poly,
      area: Math.round(signedArea * 10) / 10,
      centroid,
      floorMaterialId: matched?.floorMaterialId ?? 'floor_herringbone_honey',
      floorColor: matched?.floorColor ?? '#C78A5B',
    });
  }

  return [...detected, ...manualRooms];
}
