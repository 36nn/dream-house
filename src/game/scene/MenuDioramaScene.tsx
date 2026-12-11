import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { createShowcaseBuilding } from '../building/starterHouse';
import { WallMesh } from '../walls/WallMesh';
import { RoomFloorMesh } from '../rooms/RoomFloorMesh';
import { FurnitureMesh } from '../furniture/FurnitureMesh';

const DioramaModel: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const showcase = useMemo(() => createShowcaseBuilding(), []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y =
        Math.sin(state.clock.getElapsedTime() * 0.22) * 0.16 - 0.18;
    }
  });

  return (
    <group ref={groupRef} position={[1.4, -0.4, 0]}>
      {/* Cozy rounded diorama base (lowered slightly below y=0 to avoid floor Z-fighting) */}
      <RoundedBox args={[9.4, 0.36, 7.8]} radius={0.14} position={[0, -0.2, 0.25]} receiveShadow>
        <meshStandardMaterial color="#7B9B8E" roughness={0.9} />
      </RoundedBox>

      {showcase.rooms.map((room) => (
        <RoomFloorMesh key={room.id} room={room} selected={false} onSelect={() => {}} />
      ))}

      {showcase.walls.map((wall) => (
        <WallMesh
          key={wall.id}
          wall={wall}
          selected={false}
          wallViewMode="cutaway"
          onWallClick={() => {}}
          onOpeningClick={() => {}}
        />
      ))}

      {showcase.furniture.map((item) => (
        <FurnitureMesh key={item.id} item={item} />
      ))}
    </group>
  );
};

export const MenuDioramaScene: React.FC = () => {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [-9.2, 8.2, 10.6], fov: 34, near: 0.5, far: 80 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.06 }}
    >
      <color attach="background" args={['#8EB0A5']} />
      <fog attach="fog" args={['#8EB0A5', 18, 42]} />

      <ambientLight intensity={0.42} color="#FFF8EE" />
      <hemisphereLight args={['#FFE8D1', '#9E8168', 0.55]} />
      <directionalLight
        position={[12, 14, 9]}
        intensity={1.55}
        color="#FFD6A5"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />

      <ContactShadows
        position={[1.4, -0.35, 0]}
        opacity={0.38}
        scale={18}
        blur={2}
        far={5}
        color="#332B24"
      />

      <DioramaModel />
    </Canvas>
  );
};
