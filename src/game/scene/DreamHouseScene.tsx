import React, { useEffect, useMemo, useState } from 'react';
import { Canvas, ThreeEvent } from '@react-three/fiber';
import { ContactShadows, Grid, Html, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { useGameStore } from '../../store/useGameStore';
import { CameraRig } from '../camera/CameraRig';
import { WallMesh } from '../walls/WallMesh';
import { RoomFloorMesh } from '../rooms/RoomFloorMesh';
import { FurnitureMesh } from '../furniture/FurnitureMesh';
import {
  clampToPlot,
  findCollidingFurniture,
  findSupportSurfaceY,
  projectPointOntoWall,
  snapPoint,
  snapToNearestWall,
  wallAngle,
  wallLength,
} from '../building/geometry';
import { getTranslations } from '../../i18n/translations';
import { getCatalogItem } from '../assets/catalog';
import { LightingMood, PlotType, Vec2, WallSegment } from '../../types/game';

const LIGHTING_PRESETS: Record<
  LightingMood,
  {
    bg: Record<PlotType, string>;
    sunColor: string;
    sunIntensity: number;
    sunPos: [number, number, number];
    ambientIntensity: number;
    hemiSky: string;
    hemiGround: string;
    hemiIntensity: number;
  }
> = {
  day: {
    bg: {
      meadow: '#A8C8BC',
      desert: '#DCC0A0',
      coastal: '#B2CED8',
      forest: '#92B29F',
    },
    sunColor: '#FFF6E5',
    sunIntensity: 1.55,
    sunPos: [12, 18, 10],
    ambientIntensity: 0.45,
    hemiSky: '#F4F8FA',
    hemiGround: '#C5B09B',
    hemiIntensity: 0.55,
  },
  sunset: {
    bg: {
      meadow: '#8EB0A5',
      desert: '#C9A483',
      coastal: '#98B4BE',
      forest: '#7B9B8A',
    },
    sunColor: '#FFD5A5',
    sunIntensity: 1.45,
    sunPos: [14, 11, 8],
    ambientIntensity: 0.36,
    hemiSky: '#FFE5CC',
    hemiGround: '#9E8168',
    hemiIntensity: 0.5,
  },
  night: {
    bg: {
      meadow: '#3B4D54',
      desert: '#4A4147',
      coastal: '#334556',
      forest: '#2E3F3D',
    },
    sunColor: '#9AB8E8',
    sunIntensity: 0.42,
    sunPos: [-10, 14, -8],
    ambientIntensity: 0.22,
    hemiSky: '#5C7394',
    hemiGround: '#3A322C',
    hemiIntensity: 0.3,
  },
};

const PLOT_GROUND_COLORS: Record<PlotType, { base: string; edge: string; tuft: string }> = {
  meadow: { base: '#96B59C', edge: '#7A9981', tuft: '#759B7C' },
  desert: { base: '#CFAF8B', edge: '#B6936F', tuft: '#BA9873' },
  coastal: { base: '#A9C2BA', edge: '#8CA89F', tuft: '#85A69B' },
  forest: { base: '#7E9C84', edge: '#648069', tuft: '#5C7B63' },
};

const GabledRoofMesh: React.FC<{
  width: number;
  depth: number;
  cx: number;
  cz: number;
  maxH: number;
  roofColor: string;
}> = ({ width, depth, cx, cz, maxH, roofColor }) => {
  const alongX = width >= depth;
  const span = alongX ? depth : width;
  const run = alongX ? width : depth;
  const peak = Math.min(1.85, Math.max(0.85, span * 0.28));

  const gableGeo = useMemo(() => {
    const shape = new THREE.Shape();
    const hs = span / 2;
    shape.moveTo(-hs, 0);
    shape.lineTo(hs, 0);
    shape.lineTo(0, peak);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: run,
      bevelEnabled: false,
    });
    geo.translate(0, 0, -run / 2);
    return geo;
  }, [span, run, peak]);

  return (
    <group position={[cx, maxH, cz]}>
      {/* Warm cream eaves fascia board sitting flush on top of walls */}
      <RoundedBox
        args={[width + 0.06, 0.11, depth + 0.06]}
        radius={0.02}
        position={[0, 0.02, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#EFE7DC" roughness={0.8} />
      </RoundedBox>
      <mesh
        geometry={gableGeo}
        position={[0, 0.07, 0]}
        rotation={[0, alongX ? Math.PI / 2 : 0, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={roofColor} roughness={0.84} />
      </mesh>
    </group>
  );
};

const HipRoofMesh: React.FC<{
  width: number;
  depth: number;
  cx: number;
  cz: number;
  maxH: number;
  roofColor: string;
}> = ({ width, depth, cx, cz, maxH, roofColor }) => {
  const peak = Math.min(1.85, Math.max(0.85, Math.min(width, depth) * 0.28));

  const hipGeo = useMemo(() => {
    const hw = width / 2;
    const hd = depth / 2;
    const ridgeHalfX = width > depth ? (width - depth) * 0.36 : 0;
    const ridgeHalfZ = depth > width ? (depth - width) * 0.36 : 0;

    const fl: [number, number, number] = [-hw, 0, hd];
    const fr: [number, number, number] = [hw, 0, hd];
    const br: [number, number, number] = [hw, 0, -hd];
    const bl: [number, number, number] = [-hw, 0, -hd];

    const positions: number[] = [];
    const pushTri = (
      a: [number, number, number],
      b: [number, number, number],
      c: [number, number, number]
    ) => {
      positions.push(...a, ...b, ...c);
    };

    if (width >= depth) {
      const rl: [number, number, number] = [-ridgeHalfX, peak, 0];
      const rr: [number, number, number] = [ridgeHalfX, peak, 0];
      pushTri(fl, fr, rr);
      pushTri(fl, rr, rl);
      pushTri(br, bl, rl);
      pushTri(br, rl, rr);
      pushTri(bl, fl, rl);
      pushTri(fr, br, rr);
    } else {
      const rb: [number, number, number] = [0, peak, -ridgeHalfZ];
      const rf: [number, number, number] = [0, peak, ridgeHalfZ];
      pushTri(bl, fl, rf);
      pushTri(bl, rf, rb);
      pushTri(fr, br, rb);
      pushTri(fr, rb, rf);
      pushTri(fl, fr, rf);
      pushTri(br, bl, rb);
    }

    pushTri(fl, br, fr);
    pushTri(fl, bl, br);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.computeVertexNormals();
    return geo;
  }, [width, depth, peak]);

  return (
    <group position={[cx, maxH, cz]}>
      <RoundedBox
        args={[width + 0.06, 0.11, depth + 0.06]}
        radius={0.02}
        position={[0, 0.02, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#EFE7DC" roughness={0.8} />
      </RoundedBox>
      <mesh geometry={hipGeo} position={[0, 0.07, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={roofColor} roughness={0.84} />
      </mesh>
    </group>
  );
};

interface RoofSection {
  key: string;
  width: number;
  depth: number;
  cx: number;
  cz: number;
  maxH: number;
}

const RoofOverlay: React.FC = () => {
  const project = useGameStore((s) => s.currentProject);
  if (!project || !project.building.exterior.roofVisible) return null;

  const { walls, rooms, exterior } = project.building;
  if (walls.length < 2) return null;

  const actualWallH = walls.reduce((h, w) => Math.max(h, w.height), 0) || 2.8;
  const walledRooms = rooms.filter((r) => !r.id.startsWith('manual_room_'));

  // Fit roof sections directly onto each enclosed room's walls (falls back to walls bbox if open)
  const sections: RoofSection[] = [];
  const overhang = 0.56; // covers wall thickness (0.22m) + cozy eaves overhang

  if (walledRooms.length > 0) {
    for (const r of walledRooms) {
      let minX = Infinity;
      let maxX = -Infinity;
      let minZ = Infinity;
      let maxZ = -Infinity;
      for (const [px, pz] of r.polygon) {
        minX = Math.min(minX, px);
        maxX = Math.max(maxX, px);
        minZ = Math.min(minZ, pz);
        maxZ = Math.max(maxZ, pz);
      }
      sections.push({
        key: r.id,
        width: Math.max(1, maxX - minX + overhang),
        depth: Math.max(1, maxZ - minZ + overhang),
        cx: (minX + maxX) / 2,
        cz: (minZ + maxZ) / 2,
        maxH: actualWallH,
      });
    }
  } else {
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    for (const w of walls) {
      minX = Math.min(minX, w.start[0], w.end[0]);
      maxX = Math.max(maxX, w.start[0], w.end[0]);
      minZ = Math.min(minZ, w.start[1], w.end[1]);
      maxZ = Math.max(maxZ, w.start[1], w.end[1]);
    }
    sections.push({
      key: 'walls_fallback',
      width: Math.max(1, maxX - minX + overhang),
      depth: Math.max(1, maxZ - minZ + overhang),
      cx: (minX + maxX) / 2,
      cz: (minZ + maxZ) / 2,
      maxH: actualWallH,
    });
  }

  const { roofStyle, roofColor } = exterior;

  return (
    <group>
      {sections.map((sec) => {
        if (roofStyle === 'flat') {
          return (
            <group key={sec.key} position={[sec.cx, sec.maxH, sec.cz]}>
              <RoundedBox
                args={[sec.width, 0.22, sec.depth]}
                radius={0.04}
                position={[0, 0.11, 0]}
                castShadow
                receiveShadow
              >
                <meshStandardMaterial color={roofColor} roughness={0.82} />
              </RoundedBox>
            </group>
          );
        }
        if (roofStyle === 'hip') {
          return (
            <HipRoofMesh
              key={sec.key}
              width={sec.width}
              depth={sec.depth}
              cx={sec.cx}
              cz={sec.cz}
              maxH={sec.maxH}
              roofColor={roofColor}
            />
          );
        }
        return (
          <GabledRoofMesh
            key={sec.key}
            width={sec.width}
            depth={sec.depth}
            cx={sec.cx}
            cz={sec.cz}
            maxH={sec.maxH}
            roofColor={roofColor}
          />
        );
      })}
    </group>
  );
};

const SceneContent: React.FC = () => {
  const project = useGameStore((s) => s.currentProject);
  const activeTool = useGameStore((s) => s.activeTool);
  const selectedCatalogId = useGameStore((s) => s.selectedCatalogId);
  const placingRotationY = useGameStore((s) => s.placingRotationY);
  const selection = useGameStore((s) => s.selection);
  const wallDrawStart = useGameStore((s) => s.wallDrawStart);
  const wallViewMode = useGameStore((s) => s.wallViewMode);
  const lightingMood = useGameStore((s) => s.lightingMood);
  const settings = useGameStore((s) => s.settings);
  const selectedColor = useGameStore((s) => s.selectedColor);
  const selectedMaterialId = useGameStore((s) => s.selectedMaterialId);

  const setSelection = useGameStore((s) => s.setSelection);
  const setWallDrawStart = useGameStore((s) => s.setWallDrawStart);
  const setIsDraggingObject = useGameStore((s) => s.setIsDraggingObject);
  const addWall = useGameStore((s) => s.addWall);
  const deleteWall = useGameStore((s) => s.deleteWall);
  const updateWall = useGameStore((s) => s.updateWall);
  const addOpeningToWall = useGameStore((s) => s.addOpeningToWall);
  const deleteOpening = useGameStore((s) => s.deleteOpening);
  const updateRoom = useGameStore((s) => s.updateRoom);
  const addManualFloor = useGameStore((s) => s.addManualFloor);
  const deleteRoom = useGameStore((s) => s.deleteRoom);
  const placeFurniture = useGameStore((s) => s.placeFurniture);
  const updateFurniture = useGameStore((s) => s.updateFurniture);
  const deleteFurniture = useGameStore((s) => s.deleteFurniture);
  const showToast = useGameStore((s) => s.showToast);

  const [hoverPoint, setHoverPoint] = useState<Vec2 | null>(null);
  const [draggingFurnitureId, setDraggingFurnitureId] = useState<string | null>(null);
  const [windowDrag, setWindowDrag] = useState<{
    wallId: string;
    startOffset: number;
    endOffset: number;
  } | null>(null);

  useEffect(() => {
    if (!draggingFurnitureId && !windowDrag) return;
    const onWinUp = () => {
      if (draggingFurnitureId) {
        setDraggingFurnitureId(null);
      }
      if (windowDrag) {
        const wall = project?.building.walls.find((w) => w.id === windowDrag.wallId);
        if (wall) {
          const len = wallLength(wall.start, wall.end);
          const span = Math.abs(windowDrag.endOffset - windowDrag.startOffset) * len;
          const centerOffset = (windowDrag.startOffset + windowDrag.endOffset) / 2;
          // Single click (< 0.25m drag) places standard 1.45m window; drag stretches to exact width!
          const finalWidth = span >= 0.25 ? Math.max(0.6, Math.min(len - 0.28, span)) : 1.45;
          addOpeningToWall(wall.id, 'window', centerOffset, finalWidth);
        }
        setWindowDrag(null);
      }
      setIsDraggingObject(false);
    };
    window.addEventListener('pointerup', onWinUp);
    return () => window.removeEventListener('pointerup', onWinUp);
  }, [draggingFurnitureId, windowDrag, project, addOpeningToWall, setIsDraggingObject]);

  if (!project) return null;

  const { plot, building } = project;
  const lightPreset = LIGHTING_PRESETS[lightingMood];
  const bgHex = lightPreset.bg[plot.type];
  const groundColors = PLOT_GROUND_COLORS[plot.type];

  const isPointInsidePlot = (pt: Vec2) =>
    Math.abs(pt[0]) <= plot.width / 2 - 0.35 &&
    Math.abs(pt[1]) <= plot.depth / 2 - 0.35;

  // Magnetic snap to any existing wall endpoint within 0.6m so closing rooms is effortless!
  const snapWithWallCorners = (raw: Vec2): { pt: Vec2; snappedToCorner: boolean } => {
    let best: Vec2 | null = null;
    let bestDist = 0.6;
    for (const w of building.walls) {
      for (const endPt of [w.start, w.end]) {
        const d = Math.hypot(raw[0] - endPt[0], raw[1] - endPt[1]);
        if (d < bestDist) {
          bestDist = d;
          best = endPt;
        }
      }
    }
    if (best) return { pt: best, snappedToCorner: true };
    return {
      pt: clampToPlot(
        snapPoint(raw, settings.gridSize, settings.snapToGrid),
        plot.width,
        plot.depth,
        0.35
      ),
      snappedToCorner: false,
    };
  };

  const handleGroundMove = (e: ThreeEvent<PointerEvent>) => {
    const raw: Vec2 = [e.point.x, e.point.z];
    const snapped =
      activeTool === 'wall' || activeTool === 'floor'
        ? snapWithWallCorners(raw).pt
        : snapPoint(raw, settings.gridSize, settings.snapToGrid);
    setHoverPoint(snapped);

    if (draggingFurnitureId && activeTool === 'select') {
      const clamped = clampToPlot(snapped, plot.width, plot.depth, 0.4);
      const existing = building.furniture.find((f) => f.id === draggingFurnitureId);
      if (existing) {
        const def = getCatalogItem(existing.catalogId);
        if (def?.isWallMounted) {
          const wallSnap = snapToNearestWall(
            raw,
            building.walls,
            def.dimensions[0] * existing.scale,
            def.dimensions[2] * existing.scale
          );
          if (wallSnap) {
            updateFurniture(draggingFurnitureId, {
              position: [wallSnap.position[0], existing.position[1], wallSnap.position[1]],
              rotationY: wallSnap.rotationY,
            });
          }
        } else {
          const nextY = def?.isSurfaceItem
            ? findSupportSurfaceY(clamped, building.furniture, draggingFurnitureId)
            : existing.position[1];
          updateFurniture(draggingFurnitureId, {
            position: [clamped[0], nextY, clamped[1]],
          });
        }
      }
    }
  };

  const handleGroundUp = () => {
    if (draggingFurnitureId) {
      setDraggingFurnitureId(null);
      setIsDraggingObject(false);
    }
  };

  const handleGroundClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    const raw: Vec2 = [e.point.x, e.point.z];

    if (activeTool === 'wall') {
      const { pt: snapped, snappedToCorner } = snapWithWallCorners(raw);
      if (!wallDrawStart) {
        setWallDrawStart(snapped);
      } else {
        addWall(wallDrawStart, snapped);
        // If user snapped onto an existing corner, they just closed a loop — end the chain cleanly!
        if (snappedToCorner) {
          setWallDrawStart(null);
        } else {
          setWallDrawStart(snapped);
        }
      }
      return;
    }

    if (activeTool === 'floor') {
      const { pt: snapped } = snapWithWallCorners(raw);
      if (!wallDrawStart) {
        setWallDrawStart(snapped);
      } else {
        addManualFloor(wallDrawStart, snapped);
        setWallDrawStart(null);
      }
      return;
    }

    const snapped = clampToPlot(
      snapPoint(raw, settings.gridSize, settings.snapToGrid),
      plot.width,
      plot.depth,
      0.35
    );

    if (activeTool === 'furniture' && selectedCatalogId) {
      const def = getCatalogItem(selectedCatalogId);
      if (def?.isWallMounted) {
        const wallSnap = snapToNearestWall(
          raw,
          building.walls,
          def.dimensions[0],
          def.dimensions[2]
        );
        if (wallSnap) {
          placeFurniture(
            selectedCatalogId,
            [wallSnap.position[0], 0, wallSnap.position[1]],
            wallSnap.rotationY
          );
        } else {
          showToast(getTranslations(settings.language ?? 'ru').toastWallMountOnly);
        }
        return;
      }
      if (isPointInsidePlot(snapped)) {
        const placeY = def?.isSurfaceItem
          ? findSupportSurfaceY(snapped, building.furniture)
          : 0;
        placeFurniture(selectedCatalogId, [snapped[0], placeY, snapped[1]], placingRotationY);
      }
      return;
    }

    if (activeTool === 'select') {
      setSelection(null);
    }
  };

  const handleWallClick = (e: ThreeEvent<MouseEvent>, wall: WallSegment) => {
    e.stopPropagation();
    if (activeTool === 'erase') {
      deleteWall(wall.id);
      return;
    }
    if (activeTool === 'paint') {
      updateWall(wall.id, {
        interiorColor: selectedColor,
        interiorMaterialId: selectedMaterialId.startsWith('wall_')
          ? selectedMaterialId
          : wall.interiorMaterialId,
      });
      return;
    }
    if (activeTool === 'door') {
      const { offset } = projectPointOntoWall([e.point.x, e.point.z], wall);
      addOpeningToWall(wall.id, 'door', offset);
      return;
    }
    if (activeTool === 'window') {
      // Handled by drag-to-stretch pointerdown/pointerup so click & drag both work seamlessly
      return;
    }
    if (activeTool === 'wall') {
      // Snap cleanly to nearest existing wall endpoint when clicking a wall to close a room
      const { pt: snapped, snappedToCorner } = snapWithWallCorners([e.point.x, e.point.z]);
      if (!wallDrawStart) setWallDrawStart(snapped);
      else {
        addWall(wallDrawStart, snapped);
        setWallDrawStart(snappedToCorner ? null : snapped);
      }
      return;
    }
    if (activeTool === 'floor') {
      const { pt: snapped } = snapWithWallCorners([e.point.x, e.point.z]);
      if (!wallDrawStart) setWallDrawStart(snapped);
      else {
        addManualFloor(wallDrawStart, snapped);
        setWallDrawStart(null);
      }
      return;
    }
    if (activeTool === 'furniture' && selectedCatalogId) {
      const def = getCatalogItem(selectedCatalogId);
      if (def?.isWallMounted) {
        const wallSnap = snapToNearestWall(
          [e.point.x, e.point.z],
          building.walls,
          def.dimensions[0],
          def.dimensions[2]
        );
        if (wallSnap) {
          placeFurniture(
            selectedCatalogId,
            [wallSnap.position[0], 0, wallSnap.position[1]],
            wallSnap.rotationY
          );
        }
        return;
      }
    }
    setSelection({ kind: 'wall', id: wall.id });
  };

  const handleWallPointerDown = (e: ThreeEvent<PointerEvent>, wall: WallSegment) => {
    if (activeTool !== 'window') return;
    e.stopPropagation();
    const { offset } = projectPointOntoWall([e.point.x, e.point.z], wall);
    setWindowDrag({ wallId: wall.id, startOffset: offset, endOffset: offset });
    setIsDraggingObject(true);
  };

  const handleWallPointerMove = (e: ThreeEvent<PointerEvent>, wall: WallSegment) => {
    if (!windowDrag || windowDrag.wallId !== wall.id) return;
    e.stopPropagation();
    const { offset } = projectPointOntoWall([e.point.x, e.point.z], wall);
    setWindowDrag((prev) => (prev ? { ...prev, endOffset: offset } : null));
  };

  const handleOpeningClick = (
    e: ThreeEvent<MouseEvent>,
    wallId: string,
    openingId: string
  ) => {
    e.stopPropagation();
    if (activeTool === 'erase') {
      deleteOpening(wallId, openingId);
      return;
    }
    setSelection({ kind: 'opening', wallId, id: openingId });
  };

  // Decorative subtle grass/foliage tufts around outside of plot (inspired by screenshots 1 & 2)
  const tufts = useMemo(() => {
    const arr: [number, number, number][] = [];
    const halfW = plot.width / 2;
    const halfD = plot.depth / 2;
    for (let i = 0; i < 24; i++) {
      const ang = (i / 24) * Math.PI * 2 + 0.13;
      const dist = 1.6 + ((i * 7) % 5) * 0.7;
      const tx = Math.cos(ang) * (halfW + dist);
      const tz = Math.sin(ang) * (halfD + dist);
      arr.push([tx, 0.12, tz]);
    }
    return arr;
  }, [plot.width, plot.depth]);

  const previewCatalog = selectedCatalogId ? getCatalogItem(selectedCatalogId) : null;
  const wallPreviewLen =
    wallDrawStart && hoverPoint ? wallLength(wallDrawStart, hoverPoint) : 0;

  return (
    <>
      <color attach="background" args={[bgHex]} />
      <fog attach="fog" args={[bgHex, 24, 52]} />

      {/* Warm Cozy Lighting Rig */}
      <ambientLight intensity={lightPreset.ambientIntensity} color="#FFF8EE" />
      <hemisphereLight
        args={[lightPreset.hemiSky, lightPreset.hemiGround, lightPreset.hemiIntensity]}
      />
      <directionalLight
        position={lightPreset.sunPos}
        intensity={lightPreset.sunIntensity}
        color={lightPreset.sunColor}
        castShadow={settings.shadows}
        shadow-mapSize-width={settings.quality === 'high' ? 2048 : 1024}
        shadow-mapSize-height={settings.quality === 'high' ? 2048 : 1024}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-camera-near={1}
        shadow-camera-far={50}
        shadow-bias={-0.0005}
      />

      {/* Soft Contact Shadows for cozy miniature diorama feel */}
      {settings.shadows && (
        <ContactShadows
          position={[0, 0.032, 0]}
          opacity={lightingMood === 'night' ? 0.25 : 0.35}
          scale={plot.width + 6}
          blur={1.8}
          far={4}
          resolution={512}
          color="#3A3128"
        />
      )}

      {/* Plot Base Diorama Slab (lowered slightly below y=0 so top face never Z-fights with ground plane) */}
      <RoundedBox
        args={[plot.width + 0.6, 0.42, plot.depth + 0.6]}
        radius={0.14}
        position={[0, -0.23, 0]}
        receiveShadow
      >
        <meshStandardMaterial color={groundColors.edge} roughness={0.92} />
      </RoundedBox>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
        onPointerMove={handleGroundMove}
        onPointerUp={handleGroundUp}
        onClick={handleGroundClick}
      >
        <planeGeometry args={[plot.width, plot.depth]} />
        <meshStandardMaterial color={groundColors.base} roughness={0.94} />
      </mesh>

      {/* Subtle surrounding decorative tufts */}
      {tufts.map(([tx, ty, tz], i) => (
        <mesh key={i} position={[tx, ty - 0.14, tz]} rotation={[0, i * 0.7, 0]}>
          <coneGeometry args={[0.16 + (i % 3) * 0.06, 0.28 + (i % 2) * 0.12, 5]} />
          <meshStandardMaterial color={groundColors.tuft} roughness={0.95} />
        </mesh>
      ))}

      {/* Construction Grid (cleanly separated from ground plane) */}
      {settings.showGrid && (
        <Grid
          position={[0, 0.012, 0]}
          args={[plot.width, plot.depth]}
          cellSize={settings.gridSize}
          cellThickness={0.55}
          cellColor="#FFFFFF"
          sectionSize={2}
          sectionThickness={0.95}
          sectionColor="#E5DCD0"
          fadeDistance={36}
          fadeStrength={1}
          infiniteGrid={false}
        />
      )}

      {/* Detected Rooms (Floors) */}
      {building.rooms.map((room) => (
        <RoomFloorMesh
          key={room.id}
          room={room}
          selected={selection?.kind === 'room' && selection.id === room.id}
          onSelect={(e, r) => {
            e.stopPropagation();
            if (activeTool === 'erase' && r.id.startsWith('manual_room_')) {
              deleteRoom(r.id);
              return;
            }
            if (activeTool === 'paint') {
              updateRoom(r.id, {
                floorColor: selectedColor,
                floorMaterialId: selectedMaterialId.startsWith('floor_')
                  ? selectedMaterialId
                  : r.floorMaterialId,
              });
              return;
            }
            if (activeTool === 'select') {
              setSelection({ kind: 'room', id: r.id });
            } else {
              handleGroundClick(e);
            }
          }}
        />
      ))}

      {/* Walls & Real Openings */}
      {building.walls.map((wall) => (
        <WallMesh
          key={wall.id}
          wall={wall}
          selected={selection?.kind === 'wall' && selection.id === wall.id}
          selectedOpeningId={
            selection?.kind === 'opening' && selection.wallId === wall.id
              ? selection.id
              : null
          }
          wallViewMode={building.exterior.roofVisible ? 'full' : wallViewMode}
          onWallClick={handleWallClick}
          onWallPointerDown={handleWallPointerDown}
          onWallPointerMove={handleWallPointerMove}
          onOpeningClick={handleOpeningClick}
        />
      ))}

      {/* Live Drag-to-Stretch Window Preview on Wall */}
      {windowDrag && (() => {
        const w = building.walls.find((x) => x.id === windowDrag.wallId);
        if (!w) return null;
        const len = wallLength(w.start, w.end);
        const ang = wallAngle(w.start, w.end);
        const midX = (w.start[0] + w.end[0]) / 2;
        const midZ = (w.start[1] + w.end[1]) / 2;
        const span = Math.abs(windowDrag.endOffset - windowDrag.startOffset) * len;
        const previewW = span >= 0.25 ? Math.max(0.6, Math.min(len - 0.28, span)) : 1.45;
        const centerOffset = (windowDrag.startOffset + windowDrag.endOffset) / 2;
        const localX = centerOffset * len - len / 2;
        return (
          <group position={[midX, 0, midZ]} rotation={[0, -ang, 0]}>
            <mesh position={[localX, 0.85 + 1.35 / 2, 0]}>
              <boxGeometry args={[previewW, 1.35, w.thickness + 0.08]} />
              <meshStandardMaterial
                color="#89B4D4"
                emissive="#649073"
                emissiveIntensity={0.35}
                transparent
                opacity={0.62}
              />
            </mesh>
            <Html center position={[localX, 2.55, 0]} style={{ pointerEvents: 'none' }}>
              <div className="px-2.5 py-0.5 rounded-full bg-charcoal-800/90 text-cream-50 text-xs font-semibold whitespace-nowrap shadow-pill">
                {previewW.toFixed(2)} m × 1.35 m
              </div>
            </Html>
          </group>
        );
      })()}

      {/* Placed Furniture */}
      {building.furniture.map((item) => (
        <FurnitureMesh
          key={item.id}
          item={item}
          selected={selection?.kind === 'furniture' && selection.id === item.id}
          onSelect={(e) => {
            e.stopPropagation();
            if (activeTool === 'erase') {
              deleteFurniture(item.id);
              return;
            }
            if (activeTool === 'paint') {
              updateFurniture(item.id, { color: selectedColor });
              return;
            }
            if (activeTool === 'furniture' && selectedCatalogId) {
              const placingDef = getCatalogItem(selectedCatalogId);
              if (placingDef?.isSurfaceItem) {
                const rawPt: Vec2 = [e.point.x, e.point.z];
                const pt = clampToPlot(
                  snapPoint(rawPt, Math.min(0.25, settings.gridSize), settings.snapToGrid),
                  plot.width,
                  plot.depth,
                  0.35
                );
                const placeY = findSupportSurfaceY(pt, building.furniture);
                placeFurniture(selectedCatalogId, [pt[0], placeY, pt[1]], placingRotationY);
              }
              return;
            }
            if (activeTool === 'select') {
              setSelection({ kind: 'furniture', id: item.id });
            }
          }}
          onPointerMove={(e) => {
            if (activeTool === 'furniture' && previewCatalog?.isSurfaceItem) {
              e.stopPropagation();
              const rawPt: Vec2 = [e.point.x, e.point.z];
              setHoverPoint(
                snapPoint(rawPt, Math.min(0.25, settings.gridSize), settings.snapToGrid)
              );
            }
          }}
          onPointerDown={(e) => {
            if (
              activeTool === 'select' &&
              selection?.kind === 'furniture' &&
              selection.id === item.id
            ) {
              e.stopPropagation();
              setDraggingFurnitureId(item.id);
              setIsDraggingObject(true);
            }
          }}
        />
      ))}

      {/* Roof Overlay (when toggled on) */}
      <RoofOverlay />

      {/* Live Wall Drawing Preview */}
      {activeTool === 'wall' && hoverPoint && (() => {
        const wallBlocked =
          wallDrawStart && wallPreviewLen > 0.15
            ? Boolean(findCollidingFurniture(wallDrawStart, hoverPoint, building.furniture, 0.22))
            : false;
        const t = getTranslations(settings.language ?? 'ru');
        return (
        <group>
          {/* Cursor snap dot */}
          <mesh position={[hoverPoint[0], 0.06, hoverPoint[1]]}>
            <cylinderGeometry args={[0.12, 0.12, 0.08, 16]} />
            <meshStandardMaterial
              color={wallBlocked ? '#D95E52' : '#558265'}
              emissive={wallBlocked ? '#D95E52' : '#558265'}
              emissiveIntensity={0.4}
            />
          </mesh>
          {wallDrawStart && wallPreviewLen > 0.15 && (
            <group
              position={[
                (wallDrawStart[0] + hoverPoint[0]) / 2,
                1.4,
                (wallDrawStart[1] + hoverPoint[1]) / 2,
              ]}
              rotation={[0, -wallAngle(wallDrawStart, hoverPoint), 0]}
            >
              <mesh>
                <boxGeometry args={[wallPreviewLen, 2.8, 0.22]} />
                <meshStandardMaterial
                  color={wallBlocked ? '#D95E52' : '#649073'}
                  transparent
                  opacity={0.52}
                  roughness={0.8}
                />
              </mesh>
              <Html center position={[0, 1.7, 0]} style={{ pointerEvents: 'none' }}>
                <div
                  className={`px-2.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap shadow-pill ${
                    wallBlocked
                      ? 'bg-red-600 text-white'
                      : 'bg-charcoal-800/90 text-cream-50'
                  }`}
                >
                  {wallBlocked ? t.wallBlockedLabel : `${wallPreviewLen.toFixed(1)} m`}
                </div>
              </Html>
            </group>
          )}
        </group>
        );
      })()}

      {/* Live Manual Floor Rectangle Preview */}
      {activeTool === 'floor' && hoverPoint && (
        <group>
          <mesh position={[hoverPoint[0], 0.06, hoverPoint[1]]}>
            <cylinderGeometry args={[0.14, 0.14, 0.08, 16]} />
            <meshStandardMaterial color="#C78A5B" emissive="#C78A5B" emissiveIntensity={0.4} />
          </mesh>
          {wallDrawStart &&
            Math.abs(hoverPoint[0] - wallDrawStart[0]) > 0.2 &&
            Math.abs(hoverPoint[1] - wallDrawStart[1]) > 0.2 && (
              <group
                position={[
                  (wallDrawStart[0] + hoverPoint[0]) / 2,
                  0.045,
                  (wallDrawStart[1] + hoverPoint[1]) / 2,
                ]}
              >
                <mesh rotation={[-Math.PI / 2, 0, 0]}>
                  <planeGeometry
                    args={[
                      Math.abs(hoverPoint[0] - wallDrawStart[0]),
                      Math.abs(hoverPoint[1] - wallDrawStart[1]),
                    ]}
                  />
                  <meshStandardMaterial
                    color="#C78A5B"
                    transparent
                    opacity={0.55}
                    side={THREE.DoubleSide}
                  />
                </mesh>
                <Html center position={[0, 0.4, 0]} style={{ pointerEvents: 'none' }}>
                  <div className="px-2 py-0.5 rounded-full bg-charcoal-800/90 text-cream-50 text-xs font-semibold whitespace-nowrap shadow-pill">
                    {(
                      Math.abs(hoverPoint[0] - wallDrawStart[0]) *
                      Math.abs(hoverPoint[1] - wallDrawStart[1])
                    ).toFixed(1)}{' '}
                    m²
                  </div>
                </Html>
              </group>
            )}
        </group>
      )}

      {/* Live Furniture Placement Preview */}
      {activeTool === 'furniture' && previewCatalog && hoverPoint && (() => {
        if (previewCatalog.isWallMounted) {
          const wallSnap = snapToNearestWall(
            hoverPoint,
            building.walls,
            previewCatalog.dimensions[0],
            previewCatalog.dimensions[2]
          );
          const pos: [number, number, number] = wallSnap
            ? [wallSnap.position[0], 0, wallSnap.position[1]]
            : [hoverPoint[0], 0, hoverPoint[1]];
          const rotY = wallSnap ? wallSnap.rotationY : placingRotationY;
          return (
            <FurnitureMesh
              item={{
                id: 'preview',
                catalogId: previewCatalog.id,
                floorIndex: 0,
                position: pos,
                rotationY: rotY,
                scale: 1,
                color: previewCatalog.defaultColor,
                accentColor: previewCatalog.accentColor,
                materialId: previewCatalog.defaultMaterialId,
              }}
              isPreview
              isValidPreview={Boolean(wallSnap)}
            />
          );
        }
        const previewY = previewCatalog.isSurfaceItem
          ? findSupportSurfaceY(hoverPoint, building.furniture)
          : 0;
        return (
          <FurnitureMesh
            item={{
              id: 'preview',
              catalogId: previewCatalog.id,
              floorIndex: 0,
              position: [hoverPoint[0], previewY, hoverPoint[1]],
              rotationY: placingRotationY,
              scale: 1,
              color: previewCatalog.defaultColor,
              accentColor: previewCatalog.accentColor,
              materialId: previewCatalog.defaultMaterialId,
            }}
            isPreview
            isValidPreview={isPointInsidePlot(hoverPoint)}
          />
        );
      })()}

      <CameraRig />
    </>
  );
};

export const DreamHouseScene: React.FC = () => {
  const shadows = useGameStore((s) => s.settings.shadows);

  return (
    <div
      className="w-full h-full relative"
      onContextMenu={(e) => {
        const state = useGameStore.getState();
        if (state.wallDrawStart) {
          e.preventDefault();
          state.setWallDrawStart(null);
        } else if (state.activeTool !== 'select') {
          e.preventDefault();
          state.setActiveTool('select');
        }
      }}
    >
      <Canvas
        shadows={shadows}
        dpr={[1, 2]}
        camera={{ position: [-10.5, 10.5, 11.5], fov: 36, near: 0.5, far: 90 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
      >
        <SceneContent />
      </Canvas>
    </div>
  );
};
