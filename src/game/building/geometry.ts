import { PlacedFurniture, Vec2, WallOpening, WallSegment } from '../../types/game';
import { getCatalogItem } from '../assets/catalog';

export function snapValue(val: number, gridSize: number, enabled: boolean): number {
  if (!enabled || gridSize <= 0) return Math.round(val * 100) / 100;
  return Math.round(val / gridSize) * gridSize;
}

export function snapPoint(pt: Vec2, gridSize: number, enabled: boolean): Vec2 {
  return [snapValue(pt[0], gridSize, enabled), snapValue(pt[1], gridSize, enabled)];
}

export function wallLength(start: Vec2, end: Vec2): number {
  const dx = end[0] - start[0];
  const dz = end[1] - start[1];
  return Math.hypot(dx, dz);
}

export function wallAngle(start: Vec2, end: Vec2): number {
  return Math.atan2(end[1] - start[1], end[0] - start[0]);
}

export function clampToPlot(pt: Vec2, plotWidth: number, plotDepth: number, margin = 0.5): Vec2 {
  const hw = plotWidth / 2 - margin;
  const hd = plotDepth / 2 - margin;
  return [
    Math.max(-hw, Math.min(hw, pt[0])),
    Math.max(-hd, Math.min(hd, pt[1])),
  ];
}

export interface WallPiece {
  /** Center X in local wall coordinates (-len/2 .. +len/2) */
  x: number;
  /** Center Y in local wall coordinates (0 .. height) */
  y: number;
  width: number;
  height: number;
}

/**
 * Splits a wall into solid rectangular pieces around door and window openings
 * so openings are genuine 3D cutouts rather than floating decals.
 */
export function computeWallPieces(wall: WallSegment, displayHeight: number): WallPiece[] {
  const len = wallLength(wall.start, wall.end);
  if (len < 0.05) return [];

  const sorted = [...wall.openings]
    .map((op) => {
      const center = op.offset * len;
      const halfW = Math.min(op.width / 2, len * 0.45);
      const startX = Math.max(0.08, center - halfW);
      const endX = Math.min(len - 0.08, center + halfW);
      return {
        op,
        startX,
        endX,
      };
    })
    .filter((item) => item.endX > item.startX + 0.05)
    .sort((a, b) => a.startX - b.startX);

  const pieces: WallPiece[] = [];
  let cursor = 0;

  for (const item of sorted) {
    const { op, startX, endX } = item;
    if (startX > cursor + 0.01) {
      const w = startX - cursor;
      pieces.push({
        x: cursor + w / 2 - len / 2,
        y: displayHeight / 2,
        width: w,
        height: displayHeight,
      });
    }

    const opW = endX - startX;
    const opCenterX = startX + opW / 2 - len / 2;

    // Sill below opening (for windows)
    const sillH = Math.min(op.sillHeight, displayHeight);
    if (sillH > 0.02) {
      pieces.push({
        x: opCenterX,
        y: sillH / 2,
        width: opW,
        height: sillH,
      });
    }

    // Lintel above opening
    const opTop = op.sillHeight + op.height;
    if (displayHeight > opTop + 0.02) {
      const lintelH = displayHeight - opTop;
      pieces.push({
        x: opCenterX,
        y: opTop + lintelH / 2,
        width: opW,
        height: lintelH,
      });
    }

    cursor = Math.max(cursor, endX);
  }

  if (len - cursor > 0.01) {
    const w = len - cursor;
    pieces.push({
      x: cursor + w / 2 - len / 2,
      y: displayHeight / 2,
      width: w,
      height: displayHeight,
    });
  }

  return pieces;
}

/**
 * Projects a world XZ point onto a wall segment and returns normalized offset (0..1) and distance.
 */
export function projectPointOntoWall(
  pt: Vec2,
  wall: WallSegment
): { offset: number; distance: number } {
  const ax = wall.start[0];
  const az = wall.start[1];
  const bx = wall.end[0];
  const bz = wall.end[1];
  const dx = bx - ax;
  const dz = bz - az;
  const lenSq = dx * dx + dz * dz;
  if (lenSq < 1e-6) return { offset: 0.5, distance: Infinity };

  let t = ((pt[0] - ax) * dx + (pt[1] - az) * dz) / lenSq;
  t = Math.max(0, Math.min(1, t));
  const px = ax + t * dx;
  const pz = az + t * dz;
  return {
    offset: t,
    distance: Math.hypot(pt[0] - px, pt[1] - pz),
  };
}

export function canPlaceOpeningOnWall(
  wall: WallSegment,
  offset: number,
  width: number,
  ignoreOpeningId?: string
): boolean {
  const len = wallLength(wall.start, wall.end);
  if (len < width + 0.3) return false;
  const center = offset * len;
  const start = center - width / 2;
  const end = center + width / 2;
  if (start < 0.12 || end > len - 0.12) return false;

  for (const op of wall.openings) {
    if (op.id === ignoreOpeningId) continue;
    const oc = op.offset * len;
    const os = oc - op.width / 2 - 0.1;
    const oe = oc + op.width / 2 + 0.1;
    if (!(end <= os || start >= oe)) {
      return false;
    }
  }
  return true;
}

export function createDefaultOpening(
  type: 'door' | 'window',
  offset: number
): WallOpening {
  if (type === 'door') {
    return {
      id: `op_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      type: 'door',
      offset,
      width: 1.05,
      height: 2.15,
      sillHeight: 0,
      frameColor: '#6D859B',
      style: 'classic',
      price: 260,
    };
  }
  return {
    id: `op_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    type: 'window',
    offset,
    width: 1.45,
    height: 1.35,
    sillHeight: 0.85,
    frameColor: '#F3ECE2',
    style: 'curtain',
    price: 220,
  };
}

/**
 * Checks whether a wall segment (start -> end) intersects any placed non-rug furniture item.
 * Returns the first colliding furniture item, or null if clear.
 */
export function findCollidingFurniture(
  start: Vec2,
  end: Vec2,
  furniture: PlacedFurniture[],
  wallThickness = 0.22
): PlacedFurniture | null {
  const ax = start[0];
  const az = start[1];
  const bx = end[0];
  const bz = end[1];
  const dx = bx - ax;
  const dz = bz - az;
  const lenSq = dx * dx + dz * dz;
  if (lenSq < 1e-5) return null;

  for (const item of furniture) {
    const def = getCatalogItem(item.catalogId);
    if (!def || def.isRug) continue;

    // Project furniture center onto wall segment
    const fx = item.position[0];
    const fz = item.position[2];
    const t = Math.max(0, Math.min(1, ((fx - ax) * dx + (fz - az) * dz) / lenSq));
    const px = ax + t * dx;
    const pz = az + t * dz;

    // Transform closest point into furniture's local rotated XZ frame for accurate OBB test
    const cos = Math.cos(-item.rotationY);
    const sin = Math.sin(-item.rotationY);
    const relX = px - fx;
    const relZ = pz - fz;
    const localX = relX * cos - relZ * sin;
    const localZ = relX * sin + relZ * cos;

    const halfW = (def.dimensions[0] * item.scale) / 2 + wallThickness / 2 - 0.06;
    const halfD = (def.dimensions[2] * item.scale) / 2 + wallThickness / 2 - 0.06;

    if (Math.abs(localX) < halfW && Math.abs(localZ) < halfD) {
      return item;
    }
  }
  return null;
}

/**
 * Snaps a wall-mounted item (mirror cabinet, hanging cupboard, range hood)
 * flush against the nearest wall within maxDist, facing cleanly into the room.
 * Returns null if no wall is close enough (prevents placing in midair).
 */
export function snapToNearestWall(
  pt: Vec2,
  walls: WallSegment[],
  itemWidth: number,
  itemDepth: number,
  maxDist = 1.25
): { position: [number, number]; rotationY: number } | null {
  let best: { position: [number, number]; rotationY: number; dist: number } | null = null;

  for (const w of walls) {
    const ax = w.start[0];
    const az = w.start[1];
    const bx = w.end[0];
    const bz = w.end[1];
    const dx = bx - ax;
    const dz = bz - az;
    const len = Math.hypot(dx, dz);
    if (len < itemWidth + 0.1) continue;

    // Project point onto wall segment, clamped away from corners
    const rawT = ((pt[0] - ax) * dx + (pt[1] - az) * dz) / (len * len);
    const marginT = Math.min(0.45, (itemWidth / 2 + 0.08) / len);
    const t = Math.max(marginT, Math.min(1 - marginT, rawT));

    const px = ax + t * dx;
    const pz = az + t * dz;
    const d = Math.hypot(pt[0] - px, pt[1] - pz);
    if (d > maxDist) continue;
    if (best && d >= best.dist) continue;

    // Unit wall normal perpendicular to wall direction
    const nx = -dz / len;
    const nz = dx / len;
    const side = (pt[0] - px) * nx + (pt[1] - pz) * nz >= 0 ? 1 : -1;
    const outX = nx * side;
    const outZ = nz * side;

    const offsetFromCenter = w.thickness / 2 + itemDepth / 2 + 0.005;
    // In Three.js, local +Z rotated by rotationY points toward (sin(rotY), cos(rotY))
    const rotationY = Math.atan2(outX, outZ);

    best = {
      position: [px + outX * offsetFromCenter, pz + outZ * offsetFromCenter],
      rotationY,
      dist: d,
    };
  }

  return best ? { position: best.position, rotationY: best.rotationY } : null;
}

/**
 * Finds the top surface elevation (Y in meters) of any supporting furniture
 * (tables, desks, vanities, counters, nightstands, mantels) underneath world XZ point `pt`.
 * Returns 0 if no supporting surface is under `pt`.
 */
export function findSupportSurfaceY(
  pt: Vec2,
  furniture: PlacedFurniture[],
  ignoreId?: string
): number {
  let maxY = 0;

  for (const item of furniture) {
    if (item.id === ignoreId) continue;
    const def = getCatalogItem(item.catalogId);
    if (!def || !def.surfaceHeight) continue;

    const cos = Math.cos(-item.rotationY);
    const sin = Math.sin(-item.rotationY);
    const relX = pt[0] - item.position[0];
    const relZ = pt[1] - item.position[2];
    const localX = relX * cos - relZ * sin;
    const localZ = relX * sin + relZ * cos;

    const halfW = (def.dimensions[0] * item.scale) / 2 + 0.04;
    const halfD = (def.dimensions[2] * item.scale) / 2 + 0.04;

    if (Math.abs(localX) <= halfW && Math.abs(localZ) <= halfD) {
      const topY = item.position[1] + def.surfaceHeight * item.scale;
      if (topY > maxY) {
        maxY = topY;
      }
    }
  }

  return Math.round(maxY * 100) / 100;
}
