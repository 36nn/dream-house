import React from 'react';
import { ThreeEvent } from '@react-three/fiber';
import { WallOpening } from '../../types/game';

interface OpeningMeshProps {
  opening: WallOpening;
  wallLength: number;
  wallThickness: number;
  selected: boolean;
  onSelect: (e: ThreeEvent<MouseEvent>) => void;
}

export const OpeningMesh: React.FC<OpeningMeshProps> = ({
  opening,
  wallLength,
  wallThickness,
  selected,
  onSelect,
}) => {
  const x = opening.offset * wallLength - wallLength / 2;
  const w = opening.width;
  const h = opening.height;
  const y = opening.sillHeight + h / 2;
  const depth = wallThickness + 0.05;
  const frameT = 0.07;

  if (opening.type === 'door') {
    return (
      <group position={[x, y, 0]} onClick={onSelect}>
        {/* Outer frame (side jambs stop cleanly under lintel to prevent corner Z-fighting) */}
        <mesh position={[-w / 2 + frameT / 2, -frameT / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[frameT, h - frameT, depth - 0.004]} />
          <meshStandardMaterial color="#F3ECE2" roughness={0.7} />
        </mesh>
        <mesh position={[w / 2 - frameT / 2, -frameT / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[frameT, h - frameT, depth - 0.004]} />
          <meshStandardMaterial color="#F3ECE2" roughness={0.7} />
        </mesh>
        <mesh position={[0, h / 2 - frameT / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[w + 0.004, frameT, depth]} />
          <meshStandardMaterial color="#F3ECE2" roughness={0.7} />
        </mesh>

        {/* Door slab */}
        <mesh position={[0, -frameT / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[w - frameT * 2, h - frameT, wallThickness * 0.45]} />
          <meshStandardMaterial
            color={opening.frameColor}
            roughness={0.68}
            emissive={selected ? '#649073' : '#000000'}
            emissiveIntensity={selected ? 0.25 : 0}
          />
        </mesh>

        {/* Cozy recessed decorative panels */}
        <mesh position={[0, h * 0.16, wallThickness * 0.24]} castShadow>
          <boxGeometry args={[w * 0.56, h * 0.34, 0.02]} />
          <meshStandardMaterial color={opening.frameColor} roughness={0.75} />
        </mesh>
        <mesh position={[0, -h * 0.22, wallThickness * 0.24]} castShadow>
          <boxGeometry args={[w * 0.56, h * 0.28, 0.02]} />
          <meshStandardMaterial color={opening.frameColor} roughness={0.75} />
        </mesh>

        {/* Brass door handles both sides */}
        <mesh position={[w * 0.3, -0.05, wallThickness * 0.32]} castShadow>
          <boxGeometry args={[0.14, 0.04, 0.05]} />
          <meshStandardMaterial color="#D6B27A" roughness={0.35} metalness={0.6} />
        </mesh>
        <mesh position={[w * 0.3, -0.05, -wallThickness * 0.32]} castShadow>
          <boxGeometry args={[0.14, 0.04, 0.05]} />
          <meshStandardMaterial color="#D6B27A" roughness={0.35} metalness={0.6} />
        </mesh>
      </group>
    );
  }

  // Cozy Window with wooden sill, mullions, glass, and optional soft curtains
  return (
    <group position={[x, y, 0]} onClick={onSelect}>
      {/* Frame perimeter (jambs inset between top & sill so zero faces overlap) */}
      <mesh position={[-w / 2 + frameT / 2, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[frameT, h - frameT * 2, depth - 0.004]} />
        <meshStandardMaterial
          color={opening.frameColor}
          roughness={0.65}
          emissive={selected ? '#649073' : '#000000'}
          emissiveIntensity={selected ? 0.25 : 0}
        />
      </mesh>
      <mesh position={[w / 2 - frameT / 2, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[frameT, h - frameT * 2, depth - 0.004]} />
        <meshStandardMaterial color={opening.frameColor} roughness={0.65} />
      </mesh>
      <mesh position={[0, h / 2 - frameT / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w + 0.004, frameT, depth]} />
        <meshStandardMaterial color={opening.frameColor} roughness={0.65} />
      </mesh>
      {/* Extended cozy windowsill */}
      <mesh position={[0, -h / 2 + frameT / 2, 0.03]} castShadow receiveShadow>
        <boxGeometry args={[w + 0.14, frameT * 1.1, depth + 0.1]} />
        <meshStandardMaterial color={opening.frameColor} roughness={0.65} />
      </mesh>

      {/* Mullions (distinct Z depths so crosshair never Z-fights) */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[0.04, h - frameT * 2, 0.044]} />
        <meshStandardMaterial color={opening.frameColor} roughness={0.65} />
      </mesh>
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[w - frameT * 2, 0.04, 0.036]} />
        <meshStandardMaterial color={opening.frameColor} roughness={0.65} />
      </mesh>

      {/* Translucent warm daylight glass */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[w - frameT * 2, h - frameT * 2, 0.015]} />
        <meshStandardMaterial
          color="#DCEEF2"
          transparent
          opacity={0.42}
          roughness={0.15}
          metalness={0.1}
          emissive="#FFF3D9"
          emissiveIntensity={0.22}
        />
      </mesh>

      {/* Cozy Curtain Rod & Drapes (matching reference screenshots!) */}
      {opening.style === 'curtain' && (
        <group position={[0, 0, wallThickness * 0.62]}>
          {/* Wooden curtain rod */}
          <mesh position={[0, h / 2 + 0.12, 0.02]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.035, 0.035, w + 0.56, 12]} />
            <meshStandardMaterial color="#C88E5E" roughness={0.72} />
          </mesh>
          {/* Left drape */}
          <mesh position={[-w / 2 - 0.14, 0.04, 0.01]} castShadow receiveShadow>
            <boxGeometry args={[0.26, h + 0.24, 0.07]} />
            <meshStandardMaterial color="#E6D5C3" roughness={0.92} />
          </mesh>
          {/* Right drape */}
          <mesh position={[w / 2 + 0.14, 0.04, 0.01]} castShadow receiveShadow>
            <boxGeometry args={[0.26, h + 0.24, 0.07]} />
            <meshStandardMaterial color="#E6D5C3" roughness={0.92} />
          </mesh>
        </group>
      )}
    </group>
  );
};
