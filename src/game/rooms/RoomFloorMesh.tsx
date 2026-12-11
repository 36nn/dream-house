import React, { useMemo } from 'react';
import * as THREE from 'three';
import { ThreeEvent } from '@react-three/fiber';
import { RoomData } from '../../types/game';
import { getMaterialById } from '../materials/catalog';
import { getProceduralTexture } from '../materials/textures';

interface RoomFloorMeshProps {
  room: RoomData;
  selected: boolean;
  onSelect: (e: ThreeEvent<MouseEvent>, room: RoomData) => void;
}

export const RoomFloorMesh: React.FC<RoomFloorMeshProps> = ({
  room,
  selected,
  onSelect,
}) => {
  const matDef = getMaterialById(room.floorMaterialId);

  const geometry = useMemo(() => {
    if (room.polygon.length < 3) return null;
    const shape = new THREE.Shape();
    // Shape is in XY; when rotated -PI/2 around X, shape (x, -y) maps to world (x, 0, y)
    room.polygon.forEach(([x, z], idx) => {
      if (idx === 0) shape.moveTo(x, -z);
      else shape.lineTo(x, -z);
    });
    shape.closePath();

    const geo = new THREE.ShapeGeometry(shape);
    // Normalize UVs to world meters for consistent plank/herringbone scale
    const pos = geo.attributes.position;
    const uvs = new Float32Array(pos.count * 2);
    for (let i = 0; i < pos.count; i++) {
      uvs[i * 2] = pos.getX(i) * 0.45;
      uvs[i * 2 + 1] = pos.getY(i) * 0.45;
    }
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    return geo;
  }, [room.polygon]);

  const texture = useMemo(
    () => getProceduralTexture(matDef.pattern, room.floorColor, 1, 1),
    [matDef.pattern, room.floorColor]
  );

  if (!geometry) return null;

  return (
    <mesh
      geometry={geometry}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, 0.024, 0]}
      receiveShadow
      onClick={(e) => onSelect(e, room)}
    >
      <meshStandardMaterial
        key={texture ? 'tex' : 'solid'}
        color={texture ? '#FFFFFF' : room.floorColor}
        map={texture}
        roughness={matDef.roughness}
        metalness={matDef.metalness}
        emissive={selected ? '#649073' : '#000000'}
        emissiveIntensity={selected ? 0.16 : 0}
        side={THREE.DoubleSide}
        polygonOffset
        polygonOffsetFactor={-1}
        polygonOffsetUnits={-1}
      />
    </mesh>
  );
};
