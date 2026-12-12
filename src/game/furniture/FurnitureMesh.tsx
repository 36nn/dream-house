import React from 'react';
import { RoundedBox } from '@react-three/drei';
import { ThreeEvent } from '@react-three/fiber';
import { PlacedFurniture } from '../../types/game';
import { getCatalogItem } from '../assets/catalog';
import { renderExtraFurnitureModel } from './modelsExtra';
import { renderApplianceFurnitureModel } from './modelsAppliances';

interface FurnitureMeshProps {
  item: PlacedFurniture;
  selected?: boolean;
  isPreview?: boolean;
  isValidPreview?: boolean;
  onSelect?: (e: ThreeEvent<MouseEvent>) => void;
  onPointerDown?: (e: ThreeEvent<PointerEvent>) => void;
  onPointerMove?: (e: ThreeEvent<PointerEvent>) => void;
}

export const FurnitureMesh: React.FC<FurnitureMeshProps> = ({
  item,
  selected = false,
  isPreview = false,
  isValidPreview = true,
  onSelect,
  onPointerDown,
  onPointerMove,
}) => {
  const def = getCatalogItem(item.catalogId);
  if (!def) return null;

  const mainColor = isPreview && !isValidPreview ? '#D95E52' : item.color;
  const accentColor = item.accentColor;
  const opacity = isPreview ? 0.68 : 1;
  const transparent = isPreview;
  const emissive = selected ? '#558265' : isPreview && !isValidPreview ? '#D95E52' : '#000000';
  const emissiveIntensity = selected ? 0.22 : isPreview && !isValidPreview ? 0.25 : 0;

  const matProps = {
    roughness: 0.82,
    metalness: 0.02,
    transparent,
    opacity,
    emissive,
    emissiveIntensity,
  };

  const renderModel = () => {
    switch (def.modelType) {
      case 'sofa_cozy':
        return (
          <group>
            {/* Base */}
            <RoundedBox args={[2.16, 0.28, 0.9]} radius={0.08} position={[0, 0.22, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            {/* Seat cushions (3) */}
            {[-0.64, 0, 0.64].map((cx, i) => (
              <RoundedBox key={i} args={[0.62, 0.16, 0.74]} radius={0.06} position={[cx, 0.4, 0.04]} castShadow receiveShadow>
                <meshStandardMaterial color={mainColor} {...matProps} />
              </RoundedBox>
            ))}
            {/* Backrest */}
            <RoundedBox args={[2.12, 0.56, 0.22]} radius={0.08} position={[0, 0.58, -0.34]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            {/* Armrests */}
            <RoundedBox args={[0.24, 0.42, 0.88]} radius={0.08} position={[-0.98, 0.48, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            <RoundedBox args={[0.24, 0.42, 0.88]} radius={0.08} position={[0.98, 0.48, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            {/* Throw pillows */}
            <RoundedBox args={[0.36, 0.34, 0.14]} radius={0.06} position={[-0.72, 0.6, -0.16]} rotation={[0.15, 0.28, 0.08]} castShadow>
              <meshStandardMaterial color={accentColor} {...matProps} />
            </RoundedBox>
            <RoundedBox args={[0.34, 0.32, 0.14]} radius={0.06} position={[0.7, 0.59, -0.16]} rotation={[0.15, -0.22, -0.1]} castShadow>
              <meshStandardMaterial color="#F5EFE6" {...matProps} />
            </RoundedBox>
            {/* Short tapered legs */}
            {[[-0.92, -0.34], [0.92, -0.34], [-0.92, 0.34], [0.92, 0.34]].map(([lx, lz], i) => (
              <mesh key={i} position={[lx, 0.06, lz]} castShadow>
                <cylinderGeometry args={[0.035, 0.025, 0.12, 10]} />
                <meshStandardMaterial color="#4A4540" roughness={0.7} />
              </mesh>
            ))}
          </group>
        );

      case 'armchair_cozy':
        return (
          <group>
            <RoundedBox args={[0.92, 0.3, 0.86]} radius={0.08} position={[0, 0.24, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            <RoundedBox args={[0.88, 0.54, 0.22]} radius={0.08} position={[0, 0.58, -0.32]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            <RoundedBox args={[0.2, 0.4, 0.84]} radius={0.07} position={[-0.38, 0.46, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            <RoundedBox args={[0.2, 0.4, 0.84]} radius={0.07} position={[0.38, 0.46, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            <RoundedBox args={[0.34, 0.32, 0.14]} radius={0.06} position={[0.04, 0.58, -0.14]} rotation={[0.2, 0.12, 0]} castShadow>
              <meshStandardMaterial color={accentColor} {...matProps} />
            </RoundedBox>
            {[[-0.36, -0.32], [0.36, -0.32], [-0.36, 0.32], [0.36, 0.32]].map(([lx, lz], i) => (
              <mesh key={i} position={[lx, 0.06, lz]} castShadow>
                <cylinderGeometry args={[0.032, 0.022, 0.12, 10]} />
                <meshStandardMaterial color="#4A4540" roughness={0.7} />
              </mesh>
            ))}
          </group>
        );

      case 'coffee_table_oval':
        return (
          <group>
            <mesh position={[0, 0.4, 0]} scale={[1.25, 1, 0.75]} castShadow receiveShadow>
              <cylinderGeometry args={[0.5, 0.5, 0.07, 28]} />
              <meshStandardMaterial color={mainColor} {...matProps} />
            </mesh>
            {[[-0.38, -0.2], [0.38, -0.2], [-0.38, 0.2], [0.38, 0.2]].map(([lx, lz], i) => (
              <mesh key={i} position={[lx, 0.2, lz]} castShadow>
                <cylinderGeometry args={[0.032, 0.024, 0.4, 10]} />
                <meshStandardMaterial color={mainColor} {...matProps} />
              </mesh>
            ))}
            {/* Cozy ceramic bowl & book on table */}
            <mesh position={[0.16, 0.48, -0.04]} castShadow>
              <cylinderGeometry args={[0.11, 0.08, 0.09, 16]} />
              <meshStandardMaterial color={accentColor} roughness={0.5} />
            </mesh>
            <RoundedBox args={[0.26, 0.04, 0.19]} radius={0.01} position={[-0.22, 0.455, 0.06]} rotation={[0, 0.25, 0]} castShadow>
              <meshStandardMaterial color="#E096A8" roughness={0.8} />
            </RoundedBox>
          </group>
        );

      case 'fireplace_hearth':
        return (
          <group>
            {/* Hearth base */}
            <RoundedBox args={[1.5, 0.14, 0.56]} radius={0.03} position={[0, 0.07, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            {/* Left & right pillars */}
            <RoundedBox args={[0.36, 1.0, 0.48]} radius={0.04} position={[-0.52, 0.62, -0.02]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            <RoundedBox args={[0.36, 1.0, 0.48]} radius={0.04} position={[0.52, 0.62, -0.02]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            {/* Mantel shelf */}
            <RoundedBox args={[1.56, 0.14, 0.56]} radius={0.04} position={[0, 1.16, 0.02]} castShadow receiveShadow>
              <meshStandardMaterial color={accentColor} {...matProps} />
            </RoundedBox>
            {/* Upper chimney breast */}
            <RoundedBox args={[0.92, 1.35, 0.42]} radius={0.04} position={[0, 1.88, -0.05]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            {/* Round gold-rimmed mirror on chimney */}
            <mesh position={[0, 1.72, 0.17]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.26, 0.26, 0.04, 24]} />
              <meshStandardMaterial color="#D6A15C" roughness={0.4} metalness={0.45} />
            </mesh>
            <mesh position={[0, 1.72, 0.185]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.21, 0.21, 0.02, 24]} />
              <meshStandardMaterial color="#DCE6EA" roughness={0.15} metalness={0.6} />
            </mesh>
            {/* Firebox dark interior */}
            <mesh position={[0, 0.54, -0.14]}>
              <boxGeometry args={[0.68, 0.82, 0.18]} />
              <meshStandardMaterial color="#3A3330" roughness={0.95} />
            </mesh>
            {/* Cozy logs & warm ember glow */}
            <mesh position={[0, 0.24, 0.02]} rotation={[0, 0.3, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.06, 0.06, 0.46, 10]} />
              <meshStandardMaterial color="#7C4D30" roughness={0.9} />
            </mesh>
            <mesh position={[0, 0.32, 0.02]} castShadow>
              <coneGeometry args={[0.16, 0.32, 7]} />
              <meshStandardMaterial
                color="#FFB65C"
                emissive="#FF8C32"
                emissiveIntensity={item.lightOn !== false ? 1.8 : 0.05}
                roughness={0.4}
              />
            </mesh>
            {!isPreview && item.lightOn !== false && (
              <pointLight
                position={[0, 0.45, 0.32]}
                color="#FFAA55"
                intensity={1.6}
                distance={5.5}
                decay={2}
              />
            )}
          </group>
        );

      case 'tv_media_wall':
        return (
          <group>
            {/* Left & right open bookshelves with real recessed cubbies (zero Z-fighting!) */}
            {[-0.86, 0.86].map((sx, i) => (
              <group key={i} position={[sx, 0, 0]}>
                {/* Back panel */}
                <RoundedBox args={[0.64, 1.85, 0.06]} radius={0.015} position={[0, 0.925, -0.18]} castShadow receiveShadow>
                  <meshStandardMaterial color={mainColor} {...matProps} />
                </RoundedBox>
                {/* Left & right vertical sides */}
                <RoundedBox args={[0.055, 1.85, 0.42]} radius={0.015} position={[-0.3, 0.925, 0]} castShadow receiveShadow>
                  <meshStandardMaterial color={mainColor} {...matProps} />
                </RoundedBox>
                <RoundedBox args={[0.055, 1.85, 0.42]} radius={0.015} position={[0.3, 0.925, 0]} castShadow receiveShadow>
                  <meshStandardMaterial color={mainColor} {...matProps} />
                </RoundedBox>
                {/* Bottom closed cabinet & horizontal shelves */}
                <RoundedBox args={[0.58, 0.42, 0.4]} radius={0.02} position={[0, 0.21, 0]} castShadow receiveShadow>
                  <meshStandardMaterial color={mainColor} {...matProps} />
                </RoundedBox>
                {[0.86, 1.32, 1.82].map((sy, sIdx) => (
                  <RoundedBox key={sIdx} args={[0.58, 0.045, 0.4]} radius={0.01} position={[0, sy, 0]} castShadow receiveShadow>
                    <meshStandardMaterial color={mainColor} {...matProps} />
                  </RoundedBox>
                ))}
                {/* Colorful cozy books sitting cleanly INSIDE open shelves */}
                {[0.56, 1.02, 1.48].map((by, j) => (
                  <group key={j} position={[0, by, 0.02]}>
                    <mesh position={[-0.18, 0, 0]} castShadow>
                      <boxGeometry args={[0.065, 0.24, 0.22]} />
                      <meshStandardMaterial color="#7D8EC4" roughness={0.8} />
                    </mesh>
                    <mesh position={[-0.09, -0.02, 0.01]} castShadow>
                      <boxGeometry args={[0.065, 0.2, 0.2]} />
                      <meshStandardMaterial color="#D9865B" roughness={0.8} />
                    </mesh>
                    <mesh position={[0.0, 0.01, -0.01]} castShadow>
                      <boxGeometry args={[0.065, 0.26, 0.22]} />
                      <meshStandardMaterial color="#649073" roughness={0.8} />
                    </mesh>
                    <mesh position={[0.14, -0.02, 0.01]} castShadow>
                      <boxGeometry args={[0.15, 0.2, 0.22]} />
                      <meshStandardMaterial color="#EFE7DC" roughness={0.8} />
                    </mesh>
                  </group>
                ))}
              </group>
            ))}
            {/* Center low console */}
            <RoundedBox args={[1.08, 0.56, 0.44]} radius={0.03} position={[0, 0.28, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            {/* Upper bridge */}
            <RoundedBox args={[1.08, 0.32, 0.42]} radius={0.03} position={[0, 1.69, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            {/* TV frame & screen */}
            <RoundedBox args={[0.96, 0.62, 0.06]} radius={0.02} position={[0, 1.02, 0.05]} castShadow>
              <meshStandardMaterial color={accentColor} roughness={0.4} />
            </RoundedBox>
            <mesh position={[0, 1.02, 0.086]}>
              <planeGeometry args={[0.88, 0.54]} />
              <meshStandardMaterial color="#E6DFD6" roughness={0.25} />
            </mesh>
          </group>
        );

      case 'piano_upright':
        return (
          <group>
            <RoundedBox args={[1.42, 1.18, 0.52]} radius={0.03} position={[0, 0.59, -0.06]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            {/* Keybed */}
            <RoundedBox args={[1.42, 0.12, 0.32]} radius={0.02} position={[0, 0.72, 0.24]} castShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            {/* White & black keys strip */}
            <mesh position={[0, 0.79, 0.25]}>
              <boxGeometry args={[1.28, 0.03, 0.2]} />
              <meshStandardMaterial color="#FAF8F5" roughness={0.4} />
            </mesh>
            <mesh position={[0, 0.81, 0.2]}>
              <boxGeometry args={[1.18, 0.02, 0.09]} />
              <meshStandardMaterial color="#2E2B27" roughness={0.5} />
            </mesh>
            {/* Piano stool */}
            <RoundedBox args={[0.56, 0.1, 0.34]} radius={0.03} position={[0, 0.46, 0.68]} castShadow>
              <meshStandardMaterial color={accentColor} {...matProps} />
            </RoundedBox>
            {[[-0.22, 0.56], [0.22, 0.56], [-0.22, 0.8], [0.22, 0.8]].map(([lx, lz], i) => (
              <mesh key={i} position={[lx, 0.22, lz]} castShadow>
                <cylinderGeometry args={[0.022, 0.018, 0.44, 8]} />
                <meshStandardMaterial color={mainColor} {...matProps} />
              </mesh>
            ))}
          </group>
        );

      case 'bed_double':
        return (
          <group>
            {/* Wooden frame */}
            <RoundedBox args={[1.82, 0.28, 2.1]} radius={0.04} position={[0, 0.22, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            {/* Headboard */}
            <RoundedBox args={[1.84, 0.92, 0.12]} radius={0.05} position={[0, 0.52, -1.0]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            {/* Footboard */}
            <RoundedBox args={[1.84, 0.48, 0.1]} radius={0.04} position={[0, 0.3, 1.0]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            {/* Plush white mattress */}
            <RoundedBox args={[1.68, 0.24, 1.92]} radius={0.06} position={[0, 0.44, 0]} castShadow receiveShadow>
              <meshStandardMaterial color="#F5EFE6" roughness={0.92} />
            </RoundedBox>
            {/* Cozy duvet */}
            <RoundedBox args={[1.72, 0.18, 1.28]} radius={0.07} position={[0, 0.5, 0.28]} castShadow receiveShadow>
              <meshStandardMaterial color={accentColor} {...matProps} />
            </RoundedBox>
            {/* Pillows */}
            <RoundedBox args={[0.68, 0.18, 0.42]} radius={0.07} position={[-0.42, 0.62, -0.66]} rotation={[0.14, 0, 0]} castShadow>
              <meshStandardMaterial color="#DDE5E5" roughness={0.92} />
            </RoundedBox>
            <RoundedBox args={[0.68, 0.18, 0.42]} radius={0.07} position={[0.42, 0.62, -0.66]} rotation={[0.14, 0, 0]} castShadow>
              <meshStandardMaterial color="#DDE5E5" roughness={0.92} />
            </RoundedBox>
            <RoundedBox args={[0.38, 0.22, 0.18]} radius={0.07} position={[0, 0.64, -0.52]} castShadow>
              <meshStandardMaterial color="#E6CEB2" roughness={0.92} />
            </RoundedBox>
          </group>
        );

      case 'nightstand_round':
        return (
          <group>
            <mesh position={[0, 0.48, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.27, 0.27, 0.06, 22]} />
              <meshStandardMaterial color={mainColor} {...matProps} />
            </mesh>
            <mesh position={[0, 0.34, 0]} castShadow>
              <cylinderGeometry args={[0.23, 0.22, 0.16, 20]} />
              <meshStandardMaterial color={mainColor} {...matProps} />
            </mesh>
            {[0, 2.1, 4.2].map((ang, i) => (
              <mesh key={i} position={[Math.cos(ang) * 0.17, 0.16, Math.sin(ang) * 0.17]} castShadow>
                <cylinderGeometry args={[0.025, 0.018, 0.32, 8]} />
                <meshStandardMaterial color={mainColor} {...matProps} />
              </mesh>
            ))}
          </group>
        );

      case 'vanity_mirror':
        return (
          <group>
            <RoundedBox args={[0.98, 0.16, 0.5]} radius={0.03} position={[0, 0.74, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            {[[-0.42, -0.18], [0.42, -0.18], [-0.42, 0.18], [0.42, 0.18]].map(([lx, lz], i) => (
              <mesh key={i} position={[lx, 0.36, lz]} castShadow>
                <cylinderGeometry args={[0.028, 0.022, 0.72, 10]} />
                <meshStandardMaterial color={mainColor} {...matProps} />
              </mesh>
            ))}
            {/* Mirror frame */}
            <RoundedBox args={[0.62, 0.64, 0.06]} radius={0.03} position={[0, 1.12, -0.18]} castShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            <mesh position={[0, 1.12, -0.145]}>
              <planeGeometry args={[0.5, 0.52]} />
              <meshStandardMaterial color="#E2ECEF" roughness={0.12} metalness={0.65} />
            </mesh>
            {/* Stool tucked under */}
            <mesh position={[0, 0.44, 0.22]} castShadow>
              <cylinderGeometry args={[0.2, 0.2, 0.08, 18]} />
              <meshStandardMaterial color={accentColor} {...matProps} />
            </mesh>
            <mesh position={[0, 0.22, 0.22]} castShadow>
              <cylinderGeometry args={[0.16, 0.16, 0.4, 16]} />
              <meshStandardMaterial color={mainColor} {...matProps} />
            </mesh>
          </group>
        );

      case 'bed_bench':
        return (
          <group>
            <RoundedBox args={[1.22, 0.24, 0.46]} radius={0.07} position={[0, 0.32, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            {[[-0.5, -0.16], [0.5, -0.16], [-0.5, 0.16], [0.5, 0.16]].map(([lx, lz], i) => (
              <mesh key={i} position={[lx, 0.1, lz]} castShadow>
                <cylinderGeometry args={[0.03, 0.024, 0.2, 8]} />
                <meshStandardMaterial color={accentColor} {...matProps} />
              </mesh>
            ))}
          </group>
        );

      case 'kitchen_counter':
        return (
          <group>
            <RoundedBox args={[1.78, 0.84, 0.62]} radius={0.03} position={[0, 0.42, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            {/* Countertop */}
            <RoundedBox args={[1.82, 0.06, 0.66]} radius={0.02} position={[0, 0.87, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={accentColor} roughness={0.5} />
            </RoundedBox>
            {/* Sink basin & brass faucet */}
            <mesh position={[0.32, 0.895, 0]}>
              <boxGeometry args={[0.52, 0.02, 0.4]} />
              <meshStandardMaterial color="#B5BABD" roughness={0.3} metalness={0.6} />
            </mesh>
            <mesh position={[0.32, 1.04, -0.2]} castShadow>
              <cylinderGeometry args={[0.02, 0.02, 0.28, 10]} />
              <meshStandardMaterial color="#C9A46B" roughness={0.3} metalness={0.7} />
            </mesh>
          </group>
        );

      case 'kitchen_fridge':
        return (
          <group>
            <RoundedBox args={[0.76, 1.82, 0.7]} radius={0.09} position={[0, 0.91, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            {/* Handles */}
            <RoundedBox args={[0.04, 0.34, 0.06]} radius={0.015} position={[-0.26, 1.4, 0.37]} castShadow>
              <meshStandardMaterial color={accentColor} roughness={0.35} metalness={0.5} />
            </RoundedBox>
            <RoundedBox args={[0.04, 0.42, 0.06]} radius={0.015} position={[-0.26, 0.8, 0.37]} castShadow>
              <meshStandardMaterial color={accentColor} roughness={0.35} metalness={0.5} />
            </RoundedBox>
          </group>
        );

      case 'kitchen_stove':
        return (
          <group>
            <RoundedBox args={[0.84, 0.88, 0.64]} radius={0.03} position={[0, 0.44, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            {/* Oven glass */}
            <RoundedBox args={[0.62, 0.44, 0.04]} radius={0.02} position={[0, 0.38, 0.31]}>
              <meshStandardMaterial color={accentColor} roughness={0.3} metalness={0.3} />
            </RoundedBox>
            {/* 4 burners */}
            {[[-0.2, -0.14], [0.2, -0.14], [-0.2, 0.14], [0.2, 0.14]].map(([bx, bz], i) => (
              <mesh key={i} position={[bx, 0.895, bz]}>
                <cylinderGeometry args={[0.1, 0.1, 0.02, 16]} />
                <meshStandardMaterial color="#3A3835" roughness={0.6} />
              </mesh>
            ))}
          </group>
        );

      case 'bathtub_cozy':
        return (
          <group>
            <RoundedBox args={[1.64, 0.56, 0.8]} radius={0.18} position={[0, 0.3, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            {/* Water surface */}
            <mesh position={[0, 0.48, 0]}>
              <boxGeometry args={[1.36, 0.04, 0.56]} />
              <meshStandardMaterial color="#B9DCE3" roughness={0.15} metalness={0.1} transparent opacity={0.85} />
            </mesh>
            {/* Brass filler */}
            <mesh position={[0.72, 0.68, 0]} castShadow>
              <cylinderGeometry args={[0.025, 0.025, 0.22, 10]} />
              <meshStandardMaterial color={accentColor} roughness={0.3} metalness={0.7} />
            </mesh>
          </group>
        );

      case 'bath_vanity':
        return (
          <group>
            <RoundedBox args={[0.98, 0.82, 0.52]} radius={0.03} position={[0, 0.41, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            <RoundedBox args={[1.02, 0.06, 0.56]} radius={0.02} position={[0, 0.85, 0]} castShadow>
              <meshStandardMaterial color={accentColor} roughness={0.5} />
            </RoundedBox>
            <mesh position={[0, 0.94, 0]} castShadow>
              <cylinderGeometry args={[0.2, 0.16, 0.14, 20]} />
              <meshStandardMaterial color="#FAF8F5" roughness={0.35} />
            </mesh>
          </group>
        );

      case 'dining_set':
        return (
          <group>
            {/* Table top */}
            <RoundedBox args={[1.1, 0.07, 1.0]} radius={0.03} position={[0, 0.74, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            {[[-0.44, -0.4], [0.44, -0.4], [-0.44, 0.4], [0.44, 0.4]].map(([lx, lz], i) => (
              <mesh key={i} position={[lx, 0.36, lz]} castShadow>
                <cylinderGeometry args={[0.035, 0.028, 0.72, 10]} />
                <meshStandardMaterial color={mainColor} {...matProps} />
              </mesh>
            ))}
            {/* Cozy ceramic plates & plant centerpiece */}
            <mesh position={[0, 0.85, 0]} castShadow>
              <cylinderGeometry args={[0.09, 0.07, 0.14, 12]} />
              <meshStandardMaterial color={accentColor} roughness={0.6} />
            </mesh>
            <mesh position={[0, 0.98, 0]} castShadow>
              <dodecahedronGeometry args={[0.13, 0]} />
              <meshStandardMaterial color="#6B9966" roughness={0.85} />
            </mesh>
            {/* 4 dining chairs around table */}
            {[
              [0, 0.64, Math.PI],
              [0, -0.64, 0],
              [0.68, 0, -Math.PI / 2],
              [-0.68, 0, Math.PI / 2],
            ].map(([cx, cz, rot], i) => (
              <group key={i} position={[cx, 0, cz]} rotation={[0, rot, 0]}>
                <RoundedBox args={[0.42, 0.06, 0.42]} radius={0.02} position={[0, 0.44, 0]} castShadow>
                  <meshStandardMaterial color={mainColor} {...matProps} />
                </RoundedBox>
                <RoundedBox args={[0.42, 0.42, 0.05]} radius={0.02} position={[0, 0.66, -0.18]} castShadow>
                  <meshStandardMaterial color={mainColor} {...matProps} />
                </RoundedBox>
                {[[-0.16, -0.16], [0.16, -0.16], [-0.16, 0.16], [0.16, 0.16]].map(([lx, lz], j) => (
                  <mesh key={j} position={[lx, 0.22, lz]} castShadow>
                    <cylinderGeometry args={[0.022, 0.018, 0.44, 8]} />
                    <meshStandardMaterial color={mainColor} {...matProps} />
                  </mesh>
                ))}
              </group>
            ))}
          </group>
        );

      case 'side_table_sq':
        return (
          <group>
            <RoundedBox args={[0.54, 0.06, 0.54]} radius={0.025} position={[0, 0.51, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            {[[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]].map(([lx, lz], i) => (
              <mesh key={i} position={[lx, 0.25, lz]} castShadow>
                <cylinderGeometry args={[0.03, 0.024, 0.5, 10]} />
                <meshStandardMaterial color={mainColor} {...matProps} />
              </mesh>
            ))}
          </group>
        );

      case 'study_desk':
        return (
          <group>
            <RoundedBox args={[1.32, 0.07, 0.68]} radius={0.025} position={[0, 0.74, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            {/* Side panels */}
            <RoundedBox args={[0.06, 0.72, 0.64]} radius={0.02} position={[-0.6, 0.36, 0]} castShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            <RoundedBox args={[0.06, 0.72, 0.64]} radius={0.02} position={[0.6, 0.36, 0]} castShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            {/* Monitor */}
            <RoundedBox args={[0.56, 0.36, 0.04]} radius={0.02} position={[-0.08, 1.04, -0.14]} castShadow>
              <meshStandardMaterial color={accentColor} roughness={0.5} />
            </RoundedBox>
            <mesh position={[-0.08, 0.84, -0.14]} castShadow>
              <boxGeometry args={[0.08, 0.14, 0.06]} />
              <meshStandardMaterial color={accentColor} roughness={0.5} />
            </mesh>
            {/* Desk mini cactus */}
            <mesh position={[0.42, 0.84, -0.06]} castShadow>
              <cylinderGeometry args={[0.07, 0.055, 0.12, 12]} />
              <meshStandardMaterial color="#D9865B" roughness={0.8} />
            </mesh>
            <mesh position={[0.42, 0.96, -0.06]} castShadow>
              <capsuleGeometry args={[0.048, 0.1, 6, 10]} />
              <meshStandardMaterial color="#6B9966" roughness={0.85} />
            </mesh>
            {/* Cozy desk chair */}
            <mesh position={[0, 0.44, 0.42]} castShadow>
              <cylinderGeometry args={[0.24, 0.22, 0.08, 18]} />
              <meshStandardMaterial color="#D6A170" {...matProps} />
            </mesh>
            <RoundedBox args={[0.44, 0.34, 0.07]} radius={0.03} position={[0, 0.64, 0.62]} castShadow>
              <meshStandardMaterial color="#D6A170" {...matProps} />
            </RoundedBox>
            <mesh position={[0, 0.22, 0.42]} castShadow>
              <cylinderGeometry args={[0.035, 0.035, 0.4, 10]} />
              <meshStandardMaterial color="#4A4540" roughness={0.6} />
            </mesh>
          </group>
        );

      case 'floor_lamp':
        return (
          <group>
            {/* Tripod wooden legs */}
            {[0, 2.09, 4.18].map((ang, i) => (
              <mesh
                key={i}
                position={[Math.cos(ang) * 0.12, 0.64, Math.sin(ang) * 0.12]}
                rotation={[Math.sin(ang) * 0.12, 0, -Math.cos(ang) * 0.12]}
                castShadow
              >
                <cylinderGeometry args={[0.018, 0.022, 1.3, 8]} />
                <meshStandardMaterial color={mainColor} {...matProps} />
              </mesh>
            ))}
            {/* Warm linen lampshade */}
            <mesh position={[0, 1.42, 0]} castShadow>
              <cylinderGeometry args={[0.17, 0.23, 0.34, 20]} />
              <meshStandardMaterial
                color={accentColor}
                emissive="#FFD79A"
                emissiveIntensity={item.lightOn !== false ? 0.95 : 0.04}
                roughness={0.85}
              />
            </mesh>
            {!isPreview && item.lightOn !== false && (
              <pointLight
                position={[0, 1.35, 0]}
                color="#FFD394"
                intensity={1.5}
                distance={5.5}
                decay={2}
              />
            )}
          </group>
        );

      case 'table_lamp':
        return (
          <group>
            <mesh position={[0, 0.12, 0]} castShadow>
              <cylinderGeometry args={[0.09, 0.11, 0.24, 16]} />
              <meshStandardMaterial color={mainColor} {...matProps} />
            </mesh>
            <mesh position={[0, 0.34, 0]} castShadow>
              <cylinderGeometry args={[0.13, 0.14, 0.26, 18]} />
              <meshStandardMaterial
                color={accentColor}
                emissive="#FFDC9F"
                emissiveIntensity={item.lightOn !== false ? 1.0 : 0.04}
                roughness={0.85}
              />
            </mesh>
            {!isPreview && item.lightOn !== false && (
              <pointLight
                position={[0, 0.34, 0]}
                color="#FFD996"
                intensity={1.15}
                distance={4.2}
                decay={2}
              />
            )}
          </group>
        );

      case 'rug_cozy':
        return (
          <group>
            <RoundedBox args={[2.46, 0.024, 1.82]} radius={0.012} position={[0, 0.042, 0]} receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} roughness={0.96} />
            </RoundedBox>
            <RoundedBox args={[2.08, 0.014, 1.44]} radius={0.006} position={[0, 0.056, 0]} receiveShadow>
              <meshStandardMaterial color={accentColor} roughness={0.96} transparent={transparent} opacity={opacity} />
            </RoundedBox>
            <RoundedBox args={[1.82, 0.012, 1.18]} radius={0.005} position={[0, 0.066, 0]} receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} roughness={0.96} />
            </RoundedBox>
          </group>
        );

      case 'rug_modern':
        return (
          <group>
            <RoundedBox args={[2.38, 0.024, 1.78]} radius={0.012} position={[0, 0.042, 0]} receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} roughness={0.96} />
            </RoundedBox>
            <RoundedBox args={[1.95, 0.014, 1.38]} radius={0.006} position={[0, 0.056, 0]} receiveShadow>
              <meshStandardMaterial color="#F4EFE8" roughness={0.96} transparent={transparent} opacity={opacity} />
            </RoundedBox>
            {/* Geometric color tiles */}
            {[-0.55, 0, 0.55].map((gx, i) =>
              [-0.32, 0.32].map((gz, j) => (
                <mesh key={`${i}_${j}`} position={[gx, 0.068, gz]} receiveShadow>
                  <cylinderGeometry args={[0.2, 0.2, 0.008, 6]} />
                  <meshStandardMaterial
                    color={(i + j) % 2 === 0 ? accentColor : mainColor}
                    roughness={0.95}
                  />
                </mesh>
              ))
            )}
          </group>
        );

      case 'plant_monstera':
        return (
          <group>
            <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.2, 0.15, 0.36, 16]} />
              <meshStandardMaterial color={accentColor} roughness={0.78} />
            </mesh>
            {[
              [0, 0.56, 0, 0.24, 0.2, 0],
              [0.18, 0.68, 0.12, 0.2, 0.4, 0.35],
              [-0.18, 0.64, 0.1, 0.19, -0.3, -0.35],
              [0.1, 0.78, -0.16, 0.21, -0.35, 0.2],
              [-0.12, 0.84, -0.1, 0.18, 0.25, -0.25],
            ].map(([px, py, pz, r, rx, rz], i) => (
              <mesh key={i} position={[px, py, pz]} rotation={[rx, i * 1.1, rz]} castShadow>
                <dodecahedronGeometry args={[r, 0]} />
                <meshStandardMaterial color={mainColor} {...matProps} />
              </mesh>
            ))}
          </group>
        );

      case 'plant_cactus':
        return (
          <group>
            <mesh position={[0, 0.15, 0]} castShadow>
              <cylinderGeometry args={[0.16, 0.13, 0.3, 14]} />
              <meshStandardMaterial color={accentColor} roughness={0.7} />
            </mesh>
            <mesh position={[0, 0.52, 0]} castShadow>
              <capsuleGeometry args={[0.095, 0.42, 8, 12]} />
              <meshStandardMaterial color={mainColor} {...matProps} />
            </mesh>
            <mesh position={[0.14, 0.54, 0]} rotation={[0, 0, -0.5]} castShadow>
              <capsuleGeometry args={[0.055, 0.16, 6, 10]} />
              <meshStandardMaterial color={mainColor} {...matProps} />
            </mesh>
            <mesh position={[-0.13, 0.46, 0.03]} rotation={[0, 0, 0.55]} castShadow>
              <capsuleGeometry args={[0.05, 0.14, 6, 10]} />
              <meshStandardMaterial color={mainColor} {...matProps} />
            </mesh>
          </group>
        );

      case 'wardrobe_slatted':
        return (
          <group>
            <RoundedBox args={[1.08, 2.0, 0.58]} radius={0.04} position={[0, 1.0, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            {/* Slatted wood front detail */}
            {[-0.4, -0.24, -0.08, 0.08, 0.24, 0.4].map((sx, i) => (
              <mesh key={i} position={[sx, 1.0, 0.295]} castShadow>
                <boxGeometry args={[0.04, 1.84, 0.02]} />
                <meshStandardMaterial color={mainColor} roughness={0.8} />
              </mesh>
            ))}
            {/* Knobs */}
            <mesh position={[-0.06, 1.0, 0.32]} castShadow>
              <sphereGeometry args={[0.03, 10, 10]} />
              <meshStandardMaterial color={accentColor} roughness={0.4} metalness={0.4} />
            </mesh>
            <mesh position={[0.06, 1.0, 0.32]} castShadow>
              <sphereGeometry args={[0.03, 10, 10]} />
              <meshStandardMaterial color={accentColor} roughness={0.4} metalness={0.4} />
            </mesh>
          </group>
        );

      case 'bookshelf_tall':
        return (
          <group>
            {/* Back panel */}
            <RoundedBox args={[0.88, 1.82, 0.05]} radius={0.015} position={[0, 0.91, -0.16]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            {/* Side panels */}
            <RoundedBox args={[0.055, 1.82, 0.38]} radius={0.015} position={[-0.42, 0.91, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            <RoundedBox args={[0.055, 1.82, 0.38]} radius={0.015} position={[0.42, 0.91, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            {/* Horizontal shelves */}
            {[0.04, 0.48, 0.92, 1.36, 1.79].map((sy, i) => (
              <RoundedBox key={i} args={[0.8, 0.045, 0.36]} radius={0.01} position={[0, sy, 0]} castShadow receiveShadow>
                <meshStandardMaterial color={mainColor} {...matProps} />
              </RoundedBox>
            ))}
            {/* Books & storage boxes cleanly inside open shelves */}
            {[0.64, 1.08, 1.52].map((sy, i) => (
              <group key={i} position={[0, sy, 0.02]}>
                <mesh position={[-0.26, 0, 0]} castShadow>
                  <boxGeometry args={[0.09, 0.26, 0.22]} />
                  <meshStandardMaterial color={accentColor} roughness={0.8} />
                </mesh>
                <mesh position={[-0.14, -0.02, 0.01]} castShadow>
                  <boxGeometry args={[0.09, 0.22, 0.2]} />
                  <meshStandardMaterial color="#D9865B" roughness={0.8} />
                </mesh>
                <mesh position={[0.14, -0.01, 0.01]} castShadow>
                  <boxGeometry args={[0.28, 0.24, 0.24]} />
                  <meshStandardMaterial color="#EFE7DC" roughness={0.85} />
                </mesh>
              </group>
            ))}
          </group>
        );

      case 'garden_bench':
        return (
          <group>
            <RoundedBox args={[1.42, 0.08, 0.5]} radius={0.025} position={[0, 0.44, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            <RoundedBox args={[1.42, 0.34, 0.07]} radius={0.025} position={[0, 0.68, -0.22]} rotation={[-0.15, 0, 0]} castShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
            {[[-0.6, 0], [0.6, 0]].map(([lx], i) => (
              <mesh key={i} position={[lx, 0.22, 0]} castShadow>
                <boxGeometry args={[0.08, 0.44, 0.46]} />
                <meshStandardMaterial color={accentColor} roughness={0.6} />
              </mesh>
            ))}
          </group>
        );

      case 'stylized_tree':
        return (
          <group>
            <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.12, 0.2, 1.7, 10]} />
              <meshStandardMaterial color={accentColor} roughness={0.9} />
            </mesh>
            <mesh position={[0, 2.05, 0]} castShadow receiveShadow>
              <dodecahedronGeometry args={[0.85, 1]} />
              <meshStandardMaterial color={mainColor} {...matProps} />
            </mesh>
            <mesh position={[0.45, 1.75, 0.3]} castShadow>
              <dodecahedronGeometry args={[0.52, 1]} />
              <meshStandardMaterial color={mainColor} {...matProps} />
            </mesh>
            <mesh position={[-0.4, 1.85, -0.25]} castShadow>
              <dodecahedronGeometry args={[0.56, 1]} />
              <meshStandardMaterial color={mainColor} {...matProps} />
            </mesh>
          </group>
        );

      default: {
        const extraProps = {
          modelType: def.modelType,
          mainColor,
          accentColor,
          matProps,
          isPreview,
          lightOn: item.lightOn !== false,
        };
        const extra =
          renderExtraFurnitureModel(extraProps) ??
          renderApplianceFurnitureModel(extraProps);
        if (extra) return extra;
        return (
          <RoundedBox args={def.dimensions} radius={0.06} position={[0, def.dimensions[1] / 2, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
        );
      }
    }
  };

  return (
    <group
      position={item.position}
      rotation={[0, item.rotationY, 0]}
      scale={item.scale}
      onClick={onSelect}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
    >
      {renderModel()}
      {/* Selection ring indicator on floor */}
      {selected && !isPreview && (
        <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry
            args={[
              Math.max(def.dimensions[0], def.dimensions[2]) * 0.56,
              Math.max(def.dimensions[0], def.dimensions[2]) * 0.63,
              32,
            ]}
          />
          <meshBasicMaterial color="#558265" transparent opacity={0.85} />
        </mesh>
      )}
    </group>
  );
};
