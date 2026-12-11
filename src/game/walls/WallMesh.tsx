import React, { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { ThreeEvent } from '@react-three/fiber';
import { WallSegment, WallViewMode } from '../../types/game';
import { computeWallPieces, wallAngle, wallLength } from '../building/geometry';
import { getMaterialById } from '../materials/catalog';
import { getProceduralTexture } from '../materials/textures';
import { OpeningMesh } from './OpeningMesh';

interface WallMeshProps {
  wall: WallSegment;
  selected: boolean;
  selectedOpeningId?: string | null;
  wallViewMode: WallViewMode;
  onWallClick: (e: ThreeEvent<MouseEvent>, wall: WallSegment) => void;
  onWallPointerDown?: (e: ThreeEvent<PointerEvent>, wall: WallSegment) => void;
  onWallPointerMove?: (e: ThreeEvent<PointerEvent>, wall: WallSegment) => void;
  onOpeningClick: (e: ThreeEvent<MouseEvent>, wallId: string, openingId: string) => void;
}

const TILE_METERS = 1.6;

/**
 * Builds a BoxGeometry whose UVs are mapped in consistent world meters
 * (offsetX, offsetY along the wall) so wallpaper/brick patterns stay 100% uniform
 * and seamless across lintels, sills, and wall sections next to windows!
 */
function createWorldUVBox(
  w: number,
  h: number,
  d: number,
  offsetX: number,
  offsetY: number
): THREE.BoxGeometry {
  const geo = new THREE.BoxGeometry(w, h, d);
  const pos = geo.attributes.position;
  const norm = geo.attributes.normal;
  const uv = geo.attributes.uv;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const nx = Math.abs(norm.getX(i));
    const ny = Math.abs(norm.getY(i));

    let u = 0;
    let v = 0;
    if (ny > 0.5) {
      // Top / bottom faces
      u = (offsetX + x) / TILE_METERS;
      v = z / TILE_METERS;
    } else if (nx > 0.5) {
      // Left / right cut edges
      u = z / TILE_METERS;
      v = (offsetY + y) / TILE_METERS;
    } else {
      // Main front / back wall faces
      u = (offsetX + x) / TILE_METERS;
      v = (offsetY + y) / TILE_METERS;
    }
    uv.setXY(i, u, v);
  }
  uv.needsUpdate = true;
  return geo;
}

export const WallMesh: React.FC<WallMeshProps> = ({
  wall,
  selected,
  selectedOpeningId,
  wallViewMode,
  onWallClick,
  onWallPointerDown,
  onWallPointerMove,
  onOpeningClick,
}) => {
  const len = wallLength(wall.start, wall.end);
  const angle = wallAngle(wall.start, wall.end);
  const midX = (wall.start[0] + wall.end[0]) / 2;
  const midZ = (wall.start[1] + wall.end[1]) / 2;

  const isFrontWall = useMemo(() => {
    const avgZ = (wall.start[1] + wall.end[1]) / 2;
    const dx = Math.abs(wall.end[0] - wall.start[0]);
    const dz = Math.abs(wall.end[1] - wall.start[1]);
    return wallViewMode === 'cutaway' && dx > dz && avgZ > 1.8;
  }, [wall.start, wall.end, wallViewMode]);

  const displayHeight =
    wallViewMode === 'low' ? 0.55 : isFrontWall ? 0.35 : wall.height;

  const pieces = useMemo(
    () => computeWallPieces(wall, displayHeight),
    [wall, displayHeight]
  );

  const wallHash = useMemo(() => {
    let h = 0;
    for (let i = 0; i < wall.id.length; i++) h = (h * 31 + wall.id.charCodeAt(i)) % 97;
    return (h / 97) * 0.004;
  }, [wall.id]);

  // Build world-UV geometries per piece so pattern scale never stretches near openings
  const pieceGeometries = useMemo(
    () =>
      pieces.map((p) =>
        createWorldUVBox(
          p.width,
          p.height,
          wall.thickness - wallHash,
          p.x + len / 2,
          p.y
        )
      ),
    [pieces, wall.thickness, wallHash, len]
  );

  // Dispose previous geometries on change/unmount to prevent WebGL memory leaks
  useEffect(() => {
    return () => {
      pieceGeometries.forEach((g) => g.dispose());
    };
  }, [pieceGeometries]);

  const matDef = getMaterialById(wall.interiorMaterialId);
  // Always repeat (1, 1) because world-space UVs already encode exact meter scaling!
  const texture = useMemo(
    () => getProceduralTexture(matDef.pattern, wall.interiorColor, 1, 1),
    [matDef.pattern, wall.interiorColor]
  );

  if (len < 0.05) return null;

  return (
    <group position={[midX, 0, midZ]} rotation={[0, -angle, 0]}>
      {/* Solid wall pieces with seamless world-space UVs */}
      {pieces.map((p, idx) => (
        <mesh
          key={idx}
          geometry={pieceGeometries[idx]}
          position={[p.x, p.y, 0]}
          castShadow
          receiveShadow
          onClick={(e) => onWallClick(e, wall)}
          onPointerDown={(e) => onWallPointerDown?.(e, wall)}
          onPointerMove={(e) => onWallPointerMove?.(e, wall)}
        >
          <meshStandardMaterial
            key={texture ? 'tex' : 'solid'}
            color={texture ? '#FFFFFF' : wall.interiorColor}
            map={texture}
            roughness={matDef.roughness}
            metalness={matDef.metalness}
            emissive={selected ? '#558265' : '#000000'}
            emissiveIntensity={selected ? 0.18 : 0}
          />
        </mesh>
      ))}

      {/* Clean architectural corner end-caps */}
      <mesh position={[-len / 2, displayHeight / 2, 0]} castShadow receiveShadow>
        <boxGeometry
          args={[
            wall.thickness - 0.012 - wallHash,
            displayHeight - 0.008 - wallHash,
            wall.thickness - 0.012 - wallHash,
          ]}
        />
        <meshStandardMaterial
          color={wall.interiorColor}
          roughness={matDef.roughness}
        />
      </mesh>
      <mesh position={[len / 2, displayHeight / 2, 0]} castShadow receiveShadow>
        <boxGeometry
          args={[
            wall.thickness - 0.012 - wallHash,
            displayHeight - 0.008 - wallHash,
            wall.thickness - 0.012 - wallHash,
          ]}
        />
        <meshStandardMaterial
          color={wall.interiorColor}
          roughness={matDef.roughness}
        />
      </mesh>

      {/* Cozy warm cream baseboard along bottom */}
      <mesh position={[0, 0.085, 0]} receiveShadow>
        <boxGeometry
          args={[
            Math.max(0.05, len - 0.01),
            0.12 - wallHash,
            wall.thickness + 0.024 - wallHash,
          ]}
        />
        <meshStandardMaterial color="#EFE7DC" roughness={0.78} />
      </mesh>

      {/* Top cutaway cap trim */}
      <mesh position={[0, displayHeight + 0.018 + wallHash * 0.5, 0]} receiveShadow>
        <boxGeometry
          args={[
            len + wall.thickness - 0.01 - wallHash,
            0.032,
            wall.thickness + 0.012 - wallHash,
          ]}
        />
        <meshStandardMaterial color="#DED5C8" roughness={0.85} />
      </mesh>

      {/* Real 3D Doors & Windows */}
      {displayHeight > 1.2 &&
        wall.openings.map((op) => (
          <OpeningMesh
            key={op.id}
            opening={op}
            wallLength={len}
            wallThickness={wall.thickness}
            selected={selectedOpeningId === op.id}
            onSelect={(e) => onOpeningClick(e, wall.id, op.id)}
          />
        ))}
    </group>
  );
};
