import React, { useMemo } from 'react';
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
  onOpeningClick: (e: ThreeEvent<MouseEvent>, wallId: string, openingId: string) => void;
}

export const WallMesh: React.FC<WallMeshProps> = ({
  wall,
  selected,
  selectedOpeningId,
  wallViewMode,
  onWallClick,
  onOpeningClick,
}) => {
  const len = wallLength(wall.start, wall.end);
  const angle = wallAngle(wall.start, wall.end);
  const midX = (wall.start[0] + wall.end[0]) / 2;
  const midZ = (wall.start[1] + wall.end[1]) / 2;

  // In cutaway mode, front-facing walls (south / positive Z side) drop low so you see the cozy diorama interior!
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

  const matDef = getMaterialById(wall.interiorMaterialId);
  const texture = useMemo(
    () =>
      getProceduralTexture(
        matDef.pattern,
        wall.interiorColor,
        Math.max(1, len / 1.6),
        Math.max(1, displayHeight / 1.6)
      ),
    [matDef.pattern, wall.interiorColor, len, displayHeight]
  );

  if (len < 0.05) return null;

  return (
    <group position={[midX, 0, midZ]} rotation={[0, -angle, 0]}>
      {/* Solid wall pieces around openings */}
      {pieces.map((p, idx) => (
        <mesh
          key={idx}
          position={[p.x, p.y, 0]}
          castShadow
          receiveShadow
          onClick={(e) => onWallClick(e, wall)}
        >
          <boxGeometry args={[p.width, p.height, wall.thickness]} />
          <meshStandardMaterial
            color={texture ? '#FFFFFF' : wall.interiorColor}
            map={texture ?? undefined}
            roughness={matDef.roughness}
            metalness={matDef.metalness}
            emissive={selected ? '#558265' : '#000000'}
            emissiveIntensity={selected ? 0.18 : 0}
          />
        </mesh>
      ))}

      {/* Clean architectural corner end-caps so wall joints never show gaps */}
      <mesh position={[-len / 2, displayHeight / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[wall.thickness, displayHeight, wall.thickness]} />
        <meshStandardMaterial
          color={wall.interiorColor}
          roughness={matDef.roughness}
        />
      </mesh>
      <mesh position={[len / 2, displayHeight / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[wall.thickness, displayHeight, wall.thickness]} />
        <meshStandardMaterial
          color={wall.interiorColor}
          roughness={matDef.roughness}
        />
      </mesh>

      {/* Cozy warm cream baseboard along bottom */}
      <mesh position={[0, 0.06, 0]} receiveShadow>
        <boxGeometry args={[len + wall.thickness, 0.12, wall.thickness + 0.025]} />
        <meshStandardMaterial color="#EFE7DC" roughness={0.78} />
      </mesh>

      {/* Top cutaway cap trim */}
      <mesh position={[0, displayHeight + 0.015, 0]} receiveShadow>
        <boxGeometry args={[len + wall.thickness, 0.03, wall.thickness + 0.01]} />
        <meshStandardMaterial color="#DED5C8" roughness={0.85} />
      </mesh>

      {/* Real 3D Doors & Windows (hidden only if wall is cut down below sill) */}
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
