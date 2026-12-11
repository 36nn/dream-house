import React, { useEffect, useRef } from 'react';
import { OrbitControls } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { useGameStore } from '../../store/useGameStore';

export const CameraRig: React.FC = () => {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();
  const cameraMode = useGameStore((s) => s.cameraMode);
  const cameraCommand = useGameStore((s) => s.cameraCommand);
  const isDraggingObject = useGameStore((s) => s.isDraggingObject);

  const desiredPos = useRef<THREE.Vector3 | null>(null);
  const desiredTarget = useRef<THREE.Vector3 | null>(null);

  useEffect(() => {
    if (cameraMode === 'topdown') {
      desiredPos.current = new THREE.Vector3(0, 18, 0.01);
      desiredTarget.current = new THREE.Vector3(0, 0, 0);
    } else {
      desiredPos.current = new THREE.Vector3(-10.5, 10.5, 11.5);
      desiredTarget.current = new THREE.Vector3(0, 0.5, 0);
    }
  }, [cameraMode]);

  useEffect(() => {
    if (!cameraCommand) return;
    if (cameraCommand.type === 'reset') {
      desiredPos.current =
        cameraMode === 'topdown'
          ? new THREE.Vector3(0, 18, 0.01)
          : new THREE.Vector3(-10.5, 10.5, 11.5);
      desiredTarget.current = new THREE.Vector3(0, 0.5, 0);
    } else if (cameraCommand.type === 'focus' && cameraCommand.target) {
      const [tx, ty, tz] = cameraCommand.target;
      desiredTarget.current = new THREE.Vector3(tx, ty, tz);
      desiredPos.current = new THREE.Vector3(tx - 5.2, ty + 5.2, tz + 5.8);
    }
  }, [cameraCommand, cameraMode]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;

    const lerpSpeed = Math.min(1, delta * 6);
    if (desiredPos.current && desiredTarget.current) {
      camera.position.lerp(desiredPos.current, lerpSpeed);
      controls.target.lerp(desiredTarget.current, lerpSpeed);
      if (
        camera.position.distanceTo(desiredPos.current) < 0.06 &&
        controls.target.distanceTo(desiredTarget.current) < 0.06
      ) {
        desiredPos.current = null;
        desiredTarget.current = null;
      }
    }

    // Clamp target above ground so camera never dives underground
    if (controls.target.y < 0) controls.target.y = 0;
    if (camera.position.y < 1.0) camera.position.y = 1.0;

    controls.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enabled={!isDraggingObject}
      enableDamping
      dampingFactor={0.08}
      minDistance={3.5}
      maxDistance={32}
      minPolarAngle={0.05}
      maxPolarAngle={Math.PI / 2 - 0.06}
      onStart={() => {
        // User grabbed camera — cancel any automatic glide
        desiredPos.current = null;
        desiredTarget.current = null;
      }}
    />
  );
};
