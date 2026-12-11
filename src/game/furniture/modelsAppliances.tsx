import React from 'react';
import { RoundedBox } from '@react-three/drei';
import { ExtraModelProps } from './modelsExtra';

export function renderApplianceFurnitureModel({
  modelType,
  mainColor,
  accentColor,
  matProps,
  isPreview,
  lightOn,
}: ExtraModelProps): React.ReactNode | null {
  switch (modelType) {
    // ================= KITCHEN APPLIANCES & VARIANTS =================
    case 'fridge_french_door':
      return (
        <group>
          {/* Main stainless body */}
          <RoundedBox args={[0.94, 1.88, 0.72]} radius={0.03} position={[0, 0.94, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} roughness={0.32} metalness={0.55} />
          </RoundedBox>
          {/* Left & Right upper French doors */}
          <RoundedBox args={[0.44, 1.18, 0.05]} radius={0.02} position={[-0.23, 1.24, 0.365]} castShadow>
            <meshStandardMaterial color={mainColor} roughness={0.3} metalness={0.58} />
          </RoundedBox>
          <RoundedBox args={[0.44, 1.18, 0.05]} radius={0.02} position={[0.23, 1.24, 0.365]} castShadow>
            <meshStandardMaterial color={mainColor} roughness={0.3} metalness={0.58} />
          </RoundedBox>
          {/* Bottom freezer drawer */}
          <RoundedBox args={[0.9, 0.56, 0.05]} radius={0.02} position={[0, 0.32, 0.365]} castShadow>
            <meshStandardMaterial color={mainColor} roughness={0.3} metalness={0.58} />
          </RoundedBox>
          {/* Water & ice dispenser recess on left door */}
          <RoundedBox args={[0.2, 0.34, 0.03]} radius={0.015} position={[-0.24, 1.26, 0.39]} castShadow>
            <meshStandardMaterial color={accentColor} roughness={0.4} />
          </RoundedBox>
          {/* Vertical handles */}
          <mesh position={[-0.04, 1.22, 0.415]} castShadow><cylinderGeometry args={[0.014, 0.014, 0.65, 10]} /><meshStandardMaterial color="#E5E7EA" metalness={0.75} roughness={0.22} /></mesh>
          <mesh position={[0.04, 1.22, 0.415]} castShadow><cylinderGeometry args={[0.014, 0.014, 0.65, 10]} /><meshStandardMaterial color="#E5E7EA" metalness={0.75} roughness={0.22} /></mesh>
          <mesh position={[0, 0.52, 0.415]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.014, 0.014, 0.62, 10]} /><meshStandardMaterial color="#E5E7EA" metalness={0.75} roughness={0.22} /></mesh>
        </group>
      );

    case 'fridge_slim_modern':
      return (
        <group>
          <RoundedBox args={[0.64, 1.94, 0.64]} radius={0.025} position={[0, 0.97, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} roughness={0.55} />
          </RoundedBox>
          {/* Upper & lower matte door panels */}
          <RoundedBox args={[0.6, 1.18, 0.04]} radius={0.015} position={[0, 1.32, 0.325]} castShadow>
            <meshStandardMaterial color={mainColor} {...matProps} roughness={0.5} />
          </RoundedBox>
          <RoundedBox args={[0.6, 0.66, 0.04]} radius={0.015} position={[0, 0.36, 0.325]} castShadow>
            <meshStandardMaterial color={mainColor} {...matProps} roughness={0.5} />
          </RoundedBox>
          {/* Slim brass side handles */}
          <mesh position={[-0.24, 1.18, 0.36]} castShadow><boxGeometry args={[0.02, 0.55, 0.035]} /><meshStandardMaterial color={accentColor} metalness={0.7} roughness={0.3} /></mesh>
          <mesh position={[-0.24, 0.54, 0.36]} castShadow><boxGeometry args={[0.02, 0.28, 0.035]} /><meshStandardMaterial color={accentColor} metalness={0.7} roughness={0.3} /></mesh>
        </group>
      );

    case 'kitchen_dishwasher':
      return (
        <group>
          <RoundedBox args={[0.64, 0.84, 0.62]} radius={0.025} position={[0, 0.42, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} roughness={0.35} metalness={0.45} />
          </RoundedBox>
          <RoundedBox args={[0.66, 0.05, 0.65]} radius={0.015} position={[0, 0.86, 0]} castShadow>
            <meshStandardMaterial color="#F5EFE6" roughness={0.5} />
          </RoundedBox>
          {/* Control strip & bar handle */}
          <mesh position={[0, 0.76, 0.318]}><boxGeometry args={[0.58, 0.08, 0.015]} /><meshStandardMaterial color={accentColor} roughness={0.4} /></mesh>
          <mesh position={[0, 0.66, 0.34]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.014, 0.014, 0.48, 10]} /><meshStandardMaterial color="#E5E7EA" metalness={0.7} roughness={0.25} /></mesh>
        </group>
      );

    case 'kitchen_double_oven':
      return (
        <group>
          <RoundedBox args={[0.74, 2.0, 0.62]} radius={0.03} position={[0, 1.0, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          {/* Two stacked ovens */}
          {[0.86, 1.48].map((oy, i) => (
            <group key={i} position={[0, oy, 0.315]}>
              <RoundedBox args={[0.62, 0.48, 0.03]} radius={0.02} castShadow>
                <meshStandardMaterial color={accentColor} roughness={0.3} metalness={0.35} />
              </RoundedBox>
              <mesh position={[0, -0.02, 0.02]}><planeGeometry args={[0.46, 0.28]} /><meshStandardMaterial color="#232120" roughness={0.15} metalness={0.5} /></mesh>
              <mesh position={[0, 0.18, 0.04]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.013, 0.013, 0.48, 10]} /><meshStandardMaterial color="#D6D9DC" metalness={0.7} roughness={0.25} /></mesh>
            </group>
          ))}
        </group>
      );

    case 'kitchen_microwave_stand':
      return (
        <group>
          <RoundedBox args={[0.78, 0.84, 0.54]} radius={0.03} position={[0, 0.42, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <RoundedBox args={[0.82, 0.05, 0.58]} radius={0.02} position={[0, 0.86, 0]} castShadow>
            <meshStandardMaterial color="#F5EFE6" roughness={0.5} />
          </RoundedBox>
          {/* Microwave oven on top */}
          <RoundedBox args={[0.56, 0.34, 0.4]} radius={0.03} position={[0, 1.06, -0.02]} castShadow>
            <meshStandardMaterial color={accentColor} roughness={0.4} metalness={0.25} />
          </RoundedBox>
          <mesh position={[-0.07, 1.06, 0.186]}><planeGeometry args={[0.34, 0.22]} /><meshStandardMaterial color="#1F2429" roughness={0.15} metalness={0.4} /></mesh>
          <mesh position={[0.19, 1.06, 0.186]}><planeGeometry args={[0.09, 0.22]} /><meshStandardMaterial color="#7D8791" roughness={0.4} /></mesh>
        </group>
      );

    case 'kitchen_range_hood':
      return (
        <group position={[0, 1.65, 0]}>
          {/* Chimney flue */}
          <RoundedBox args={[0.3, 0.72, 0.28]} radius={0.015} position={[0, 0.54, -0.1]} castShadow>
            <meshStandardMaterial color={mainColor} roughness={0.32} metalness={0.6} />
          </RoundedBox>
          {/* Hood canopy */}
          <RoundedBox args={[0.88, 0.18, 0.52]} radius={0.025} position={[0, 0.1, 0]} castShadow>
            <meshStandardMaterial color={mainColor} roughness={0.32} metalness={0.6} />
          </RoundedBox>
          <mesh position={[0, 0.005, 0]}><boxGeometry args={[0.76, 0.015, 0.38]} /><meshStandardMaterial color={accentColor} roughness={0.6} /></mesh>
        </group>
      );

    case 'kitchen_toaster_station':
      return (
        <group>
          <RoundedBox args={[0.88, 0.84, 0.58]} radius={0.03} position={[0, 0.42, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <RoundedBox args={[0.92, 0.05, 0.62]} radius={0.02} position={[0, 0.86, 0]} castShadow>
            <meshStandardMaterial color="#D6A170" roughness={0.65} />
          </RoundedBox>
          {/* Retro pastel toaster */}
          <RoundedBox args={[0.26, 0.18, 0.18]} radius={0.04} position={[-0.2, 0.98, 0]} castShadow>
            <meshStandardMaterial color={accentColor} roughness={0.35} metalness={0.2} />
          </RoundedBox>
          {/* Electric kettle */}
          <mesh position={[0.2, 1.0, 0]} castShadow><cylinderGeometry args={[0.08, 0.11, 0.22, 16]} /><meshStandardMaterial color={accentColor} roughness={0.32} metalness={0.25} /></mesh>
          <mesh position={[0.2, 1.12, 0]} castShadow><cylinderGeometry args={[0.075, 0.08, 0.03, 16]} /><meshStandardMaterial color="#D6D9DC" metalness={0.6} roughness={0.3} /></mesh>
        </group>
      );

    case 'kitchen_mixer_counter':
      return (
        <group>
          <RoundedBox args={[0.92, 0.84, 0.58]} radius={0.03} position={[0, 0.42, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <RoundedBox args={[0.96, 0.05, 0.62]} radius={0.02} position={[0, 0.86, 0]} castShadow>
            <meshStandardMaterial color="#FAF8F5" roughness={0.45} />
          </RoundedBox>
          {/* Stand Mixer */}
          <RoundedBox args={[0.24, 0.06, 0.18]} radius={0.02} position={[-0.14, 0.92, 0]} castShadow><meshStandardMaterial color={accentColor} roughness={0.3} /></RoundedBox>
          <RoundedBox args={[0.1, 0.26, 0.12]} radius={0.03} position={[-0.22, 1.06, 0]} castShadow><meshStandardMaterial color={accentColor} roughness={0.3} /></RoundedBox>
          <RoundedBox args={[0.26, 0.11, 0.13]} radius={0.04} position={[-0.12, 1.18, 0]} castShadow><meshStandardMaterial color={accentColor} roughness={0.3} /></RoundedBox>
          {/* Stainless bowl */}
          <mesh position={[-0.08, 1.01, 0]} castShadow><cylinderGeometry args={[0.095, 0.07, 0.13, 18]} /><meshStandardMaterial color="#D6D9DC" metalness={0.75} roughness={0.22} /></mesh>
          {/* Wooden cutting board */}
          <RoundedBox args={[0.3, 0.025, 0.22]} radius={0.01} position={[0.24, 0.9, 0.04]} castShadow><meshStandardMaterial color="#C89262" roughness={0.75} /></RoundedBox>
        </group>
      );

    case 'kitchen_wine_cooler':
      return (
        <group>
          <RoundedBox args={[0.56, 0.86, 0.56]} radius={0.025} position={[0, 0.43, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} roughness={0.45} />
          </RoundedBox>
          {/* Glass front door */}
          <mesh position={[0, 0.43, 0.286]}><planeGeometry args={[0.44, 0.72]} /><meshStandardMaterial color="#2C353D" transparent opacity={0.62} roughness={0.12} metalness={0.4} /></mesh>
          {/* Wood racks visible inside */}
          {[0.24, 0.42, 0.6].map((ry, i) => (
            <mesh key={i} position={[0, ry, 0.25]}><boxGeometry args={[0.42, 0.02, 0.06]} /><meshStandardMaterial color={accentColor} roughness={0.7} /></mesh>
          ))}
        </group>
      );

    case 'kitchen_trash_bin':
      return (
        <group>
          <RoundedBox args={[0.38, 0.62, 0.32]} radius={0.05} position={[0, 0.31, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} roughness={0.35} metalness={0.55} />
          </RoundedBox>
          <RoundedBox args={[0.4, 0.06, 0.34]} radius={0.02} position={[0, 0.64, 0]} castShadow>
            <meshStandardMaterial color={accentColor} roughness={0.5} />
          </RoundedBox>
          <mesh position={[0, 0.03, 0.175]}><boxGeometry args={[0.12, 0.03, 0.04]} /><meshStandardMaterial color={accentColor} roughness={0.5} /></mesh>
        </group>
      );

    case 'kitchen_breakfast_bar':
      return (
        <group>
          <RoundedBox args={[1.68, 0.98, 0.42]} radius={0.03} position={[0, 0.49, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <RoundedBox args={[1.76, 0.07, 0.58]} radius={0.025} position={[0, 1.02, 0.04]} castShadow receiveShadow>
            <meshStandardMaterial color={accentColor} roughness={0.5} />
          </RoundedBox>
        </group>
      );

    case 'kitchen_dish_rack':
      return (
        <group>
          {[[-0.4, -0.18], [0.4, -0.18], [-0.4, 0.18], [0.4, 0.18]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.86, lz]} castShadow><boxGeometry args={[0.05, 1.72, 0.05]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          ))}
          {[0.32, 0.78, 1.24, 1.68].map((sy, i) => (
            <group key={i} position={[0, sy, 0]}>
              <RoundedBox args={[0.86, 0.04, 0.4]} radius={0.01} castShadow><meshStandardMaterial color={mainColor} {...matProps} /></RoundedBox>
              {i > 0 && i < 3 && (
                <>
                  <mesh position={[-0.22, 0.08, 0]} castShadow><cylinderGeometry args={[0.12, 0.11, 0.1, 16]} /><meshStandardMaterial color={accentColor} roughness={0.4} /></mesh>
                  <mesh position={[0.18, 0.1, 0]} castShadow><cylinderGeometry args={[0.09, 0.07, 0.14, 16]} /><meshStandardMaterial color="#9DC7B5" roughness={0.45} /></mesh>
                </>
              )}
            </group>
          ))}
        </group>
      );

    // ================= LIVING VARIANTS =================
    case 'tv_retro_stand':
      return (
        <group>
          <RoundedBox args={[1.5, 0.42, 0.44]} radius={0.03} position={[0, 0.42, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          {[[-0.66, -0.16], [0.66, -0.16], [-0.66, 0.16], [0.66, 0.16]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.12, lz]} castShadow><cylinderGeometry args={[0.025, 0.018, 0.24, 8]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          ))}
          <RoundedBox args={[1.1, 0.64, 0.05]} radius={0.02} position={[0, 0.96, -0.04]} castShadow>
            <meshStandardMaterial color={accentColor} roughness={0.35} />
          </RoundedBox>
          <mesh position={[0, 0.96, -0.01]}><planeGeometry args={[1.02, 0.56]} /><meshStandardMaterial color="#3B454F" roughness={0.2} /></mesh>
        </group>
      );

    case 'bar_cart_brass':
      return (
        <group>
          {[0.24, 0.72].map((sy, i) => (
            <group key={i} position={[0, sy, 0]}>
              <RoundedBox args={[0.78, 0.03, 0.42]} radius={0.01} castShadow><meshStandardMaterial color="#DCEEF2" transparent opacity={0.55} roughness={0.15} /></RoundedBox>
              <RoundedBox args={[0.8, 0.04, 0.44]} radius={0.01} position={[0, -0.02, 0]}><meshStandardMaterial color={mainColor} metalness={0.7} roughness={0.3} /></RoundedBox>
            </group>
          ))}
          {[[-0.36, -0.18], [0.36, -0.18], [-0.36, 0.18], [0.36, 0.18]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.44, lz]} castShadow><cylinderGeometry args={[0.016, 0.016, 0.78, 8]} /><meshStandardMaterial color={mainColor} metalness={0.7} roughness={0.3} /></mesh>
          ))}
          {[-0.18, -0.04, 0.12].map((bx, i) => (
            <mesh key={i} position={[bx, 0.86, 0]} castShadow><cylinderGeometry args={[0.038, 0.042, 0.24, 12]} /><meshStandardMaterial color={i === 1 ? '#D9865B' : accentColor} roughness={0.3} /></mesh>
          ))}
        </group>
      );

    case 'fireplace_modern':
      return (
        <group>
          <RoundedBox args={[1.72, 1.28, 0.44]} radius={0.03} position={[0, 0.64, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <mesh position={[0, 0.58, 0.18]}><boxGeometry args={[1.28, 0.36, 0.12]} /><meshStandardMaterial color="#1F1D1A" roughness={0.9} /></mesh>
          <mesh position={[0, 0.54, 0.21]}><boxGeometry args={[1.05, 0.14, 0.05]} /><meshStandardMaterial color={accentColor} emissive="#FF8C32" emissiveIntensity={lightOn ? 1.8 : 0.05} /></mesh>
          {!isPreview && lightOn && <pointLight position={[0, 0.62, 0.42]} color="#FFAA55" intensity={1.7} distance={6} decay={2} />}
        </group>
      );

    // ================= BEDROOM VARIANTS =================
    case 'bed_round_plush':
      return (
        <group>
          <mesh position={[0, 0.22, 0]} castShadow receiveShadow><cylinderGeometry args={[1.08, 1.08, 0.36, 32]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          <mesh position={[0, 0.42, 0]} castShadow receiveShadow><cylinderGeometry args={[1.0, 1.0, 0.16, 32]} /><meshStandardMaterial color="#FAF8F5" roughness={0.92} /></mesh>
          <mesh position={[0, 0.48, 0.18]} castShadow><cylinderGeometry args={[0.92, 0.92, 0.12, 28]} /><meshStandardMaterial color={accentColor} roughness={0.94} /></mesh>
          <RoundedBox args={[0.58, 0.18, 0.36]} radius={0.06} position={[-0.32, 0.58, -0.52]} castShadow><meshStandardMaterial color="#FAF8F5" roughness={0.92} /></RoundedBox>
          <RoundedBox args={[0.58, 0.18, 0.36]} radius={0.06} position={[0.32, 0.58, -0.52]} castShadow><meshStandardMaterial color="#FAF8F5" roughness={0.92} /></RoundedBox>
        </group>
      );

    case 'baby_crib':
      return (
        <group>
          <RoundedBox args={[1.24, 0.16, 0.7]} radius={0.03} position={[0, 0.32, 0]} castShadow receiveShadow><meshStandardMaterial color={accentColor} roughness={0.92} /></RoundedBox>
          {[[-0.62, -0.34], [0.62, -0.34], [-0.62, 0.34], [0.62, 0.34]].map(([px, pz], i) => (
            <mesh key={i} position={[px, 0.48, pz]} castShadow><cylinderGeometry args={[0.028, 0.028, 0.94, 10]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          ))}
          {[-0.44, -0.22, 0, 0.22, 0.44].map((sx, i) => (
            <group key={i}>
              <mesh position={[sx, 0.62, 0.34]} castShadow><cylinderGeometry args={[0.014, 0.014, 0.62, 8]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
              <mesh position={[sx, 0.62, -0.34]} castShadow><cylinderGeometry args={[0.014, 0.014, 0.62, 8]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
            </group>
          ))}
          <mesh position={[0, 0.92, 0.34]} castShadow><boxGeometry args={[1.28, 0.05, 0.05]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          <mesh position={[0, 0.92, -0.34]} castShadow><boxGeometry args={[1.28, 0.05, 0.05]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
        </group>
      );

    case 'privacy_screen':
      return (
        <group>
          {[-0.46, 0, 0.46].map((px, i) => (
            <RoundedBox
              key={i}
              args={[0.46, 1.72, 0.04]}
              radius={0.015}
              position={[px, 0.86, i === 1 ? -0.08 : 0.06]}
              rotation={[0, i === 0 ? 0.32 : i === 2 ? -0.32 : 0, 0]}
              castShadow
              receiveShadow
            >
              <meshStandardMaterial color={i === 1 ? accentColor : mainColor} {...matProps} />
            </RoundedBox>
          ))}
        </group>
      );

    // ================= BATHROOM VARIANTS =================
    case 'laundry_tower':
      return (
        <group>
          {[0.44, 1.32].map((ly, i) => (
            <group key={i} position={[0, ly, 0]}>
              <RoundedBox args={[0.66, 0.84, 0.64]} radius={0.035} castShadow receiveShadow><meshStandardMaterial color={mainColor} {...matProps} /></RoundedBox>
              <mesh position={[0, 0, 0.325]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.21, 0.21, 0.04, 22]} /><meshStandardMaterial color={accentColor} roughness={0.35} metalness={0.4} /></mesh>
              <mesh position={[0, 0, 0.35]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.16, 0.16, 0.01, 20]} /><meshStandardMaterial color="#343A40" roughness={0.2} /></mesh>
            </group>
          ))}
        </group>
      );

    case 'corner_jacuzzi':
      return (
        <group>
          <RoundedBox args={[1.5, 0.58, 1.5]} radius={0.14} position={[0, 0.29, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <mesh position={[0.04, 0.52, 0.04]}><cylinderGeometry args={[0.58, 0.58, 0.06, 26]} /><meshStandardMaterial color={accentColor} roughness={0.15} metalness={0.1} transparent opacity={0.85} /></mesh>
        </group>
      );

    case 'bath_mirror_cab':
      return (
        <group position={[0, 1.32, 0]}>
          <RoundedBox args={[0.8, 0.72, 0.18]} radius={0.025} position={[0, 0.36, 0]} castShadow><meshStandardMaterial color={mainColor} {...matProps} /></RoundedBox>
          <mesh position={[0, 0.36, 0.095]}><planeGeometry args={[0.7, 0.62]} /><meshStandardMaterial color={accentColor} roughness={0.1} metalness={0.75} /></mesh>
        </group>
      );

    // ================= OFFICE & HOBBIES =================
    case 'synth_keyboard':
      return (
        <group>
          <RoundedBox args={[1.28, 0.1, 0.38]} radius={0.025} position={[0, 0.76, 0]} castShadow><meshStandardMaterial color={mainColor} {...matProps} /></RoundedBox>
          <mesh position={[0, 0.82, 0.05]}><boxGeometry args={[1.12, 0.025, 0.18]} /><meshStandardMaterial color={accentColor} roughness={0.35} /></mesh>
          <mesh position={[0, 0.835, 0.01]}><boxGeometry args={[1.04, 0.02, 0.08]} /><meshStandardMaterial color="#1F1D1A" roughness={0.4} /></mesh>
          {/* X-stand */}
          <mesh position={[0, 0.38, 0]} rotation={[0, 0, 0.55]} castShadow><boxGeometry args={[0.04, 0.92, 0.3]} /><meshStandardMaterial color="#4A4B56" roughness={0.5} /></mesh>
          <mesh position={[0, 0.38, 0]} rotation={[0, 0, -0.55]} castShadow><boxGeometry args={[0.04, 0.92, 0.3]} /><meshStandardMaterial color="#4A4B56" roughness={0.5} /></mesh>
        </group>
      );

    case 'printer_desk':
      return (
        <group>
          <RoundedBox args={[0.92, 0.06, 0.6]} radius={0.02} position={[0, 0.74, 0]} castShadow receiveShadow><meshStandardMaterial color={mainColor} {...matProps} /></RoundedBox>
          {[[-0.4, -0.24], [0.4, -0.24], [-0.4, 0.24], [0.4, 0.24]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.36, lz]} castShadow><cylinderGeometry args={[0.024, 0.024, 0.72, 8]} /><meshStandardMaterial color="#4A4B56" roughness={0.5} /></mesh>
          ))}
          {/* 3D Printer frame */}
          <RoundedBox args={[0.42, 0.06, 0.42]} radius={0.015} position={[0, 0.8, 0]} castShadow><meshStandardMaterial color="#3B3635" roughness={0.5} /></RoundedBox>
          <mesh position={[-0.18, 1.02, 0]} castShadow><boxGeometry args={[0.035, 0.42, 0.035]} /><meshStandardMaterial color="#3B3635" /></mesh>
          <mesh position={[0.18, 1.02, 0]} castShadow><boxGeometry args={[0.035, 0.42, 0.035]} /><meshStandardMaterial color="#3B3635" /></mesh>
          <mesh position={[0, 1.22, 0]} castShadow><boxGeometry args={[0.4, 0.035, 0.035]} /><meshStandardMaterial color="#3B3635" /></mesh>
          {/* Filament spool */}
          <mesh position={[0.12, 1.28, -0.04]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.08, 0.08, 0.05, 16]} /><meshStandardMaterial color={accentColor} roughness={0.5} /></mesh>
        </group>
      );

    case 'podcast_desk':
      return (
        <group>
          <RoundedBox args={[1.32, 0.065, 0.68]} radius={0.02} position={[0, 0.74, 0]} castShadow receiveShadow><meshStandardMaterial color={mainColor} {...matProps} /></RoundedBox>
          {[[-0.6, -0.28], [0.6, -0.28], [-0.6, 0.28], [0.6, 0.28]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.36, lz]} castShadow><boxGeometry args={[0.05, 0.72, 0.05]} /><meshStandardMaterial color={accentColor} roughness={0.5} /></mesh>
          ))}
          <RoundedBox args={[0.52, 0.32, 0.04]} radius={0.015} position={[0, 1.0, -0.18]} castShadow><meshStandardMaterial color="#2E2B27" /></RoundedBox>
          {/* Boom arm + condenser mic */}
          <mesh position={[-0.42, 0.94, -0.12]} rotation={[0, 0, -0.45]} castShadow><cylinderGeometry args={[0.012, 0.012, 0.44, 8]} /><meshStandardMaterial color={accentColor} /></mesh>
          <mesh position={[-0.28, 1.04, 0.06]} castShadow><capsuleGeometry args={[0.035, 0.08, 6, 12]} /><meshStandardMaterial color="#2E2B27" roughness={0.4} /></mesh>
        </group>
      );

    // ================= OUTDOOR VARIANTS =================
    case 'bbq_grill':
      return (
        <group>
          <RoundedBox args={[0.72, 0.42, 0.46]} radius={0.05} position={[0, 0.88, 0]} castShadow><meshStandardMaterial color={mainColor} roughness={0.4} metalness={0.5} /></RoundedBox>
          <RoundedBox args={[1.18, 0.05, 0.48]} radius={0.015} position={[0, 0.72, 0]} castShadow><meshStandardMaterial color={accentColor} roughness={0.35} metalness={0.6} /></RoundedBox>
          {[[-0.32, -0.18], [0.32, -0.18], [-0.32, 0.18], [0.32, 0.18]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.36, lz]} castShadow><cylinderGeometry args={[0.024, 0.024, 0.72, 8]} /><meshStandardMaterial color={mainColor} roughness={0.5} /></mesh>
          ))}
        </group>
      );

    case 'garden_hammock':
      return (
        <group>
          <mesh position={[0, 0.08, 0]} castShadow><boxGeometry args={[2.1, 0.08, 0.1]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          <mesh position={[-1.02, 0.56, 0]} rotation={[0, 0, 0.42]} castShadow><boxGeometry args={[0.08, 1.12, 0.08]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          <mesh position={[1.02, 0.56, 0]} rotation={[0, 0, -0.42]} castShadow><boxGeometry args={[0.08, 1.12, 0.08]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          <RoundedBox args={[1.65, 0.08, 0.72]} radius={0.04} position={[0, 0.62, 0]} castShadow><meshStandardMaterial color={accentColor} roughness={0.94} /></RoundedBox>
        </group>
      );

    case 'garden_swing':
      return (
        <group>
          {[[-0.92, -0.45], [0.92, -0.45], [-0.92, 0.45], [0.92, 0.45]].map(([px, pz], i) => (
            <mesh key={i} position={[px, 0.94, pz]} rotation={[pz > 0 ? -0.14 : 0.14, 0, 0]} castShadow>
              <cylinderGeometry args={[0.038, 0.042, 1.9, 10]} />
              <meshStandardMaterial color={mainColor} {...matProps} />
            </mesh>
          ))}
          {/* Top canopy */}
          <RoundedBox args={[2.0, 0.08, 1.1]} radius={0.03} position={[0, 1.88, 0]} rotation={[-0.12, 0, 0]} castShadow>
            <meshStandardMaterial color={accentColor} roughness={0.92} />
          </RoundedBox>
          {/* Hanging swing bench */}
          <RoundedBox args={[1.38, 0.1, 0.5]} radius={0.03} position={[0, 0.52, 0]} castShadow><meshStandardMaterial color={mainColor} {...matProps} /></RoundedBox>
          <RoundedBox args={[1.38, 0.42, 0.08]} radius={0.03} position={[0, 0.74, -0.22]} castShadow><meshStandardMaterial color={accentColor} roughness={0.92} /></RoundedBox>
        </group>
      );

    case 'outdoor_hot_tub':
      return (
        <group>
          <mesh position={[0, 0.44, 0]} castShadow receiveShadow><cylinderGeometry args={[0.96, 0.94, 0.88, 28]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          <mesh position={[0, 0.8, 0]}><cylinderGeometry args={[0.84, 0.84, 0.14, 26]} /><meshStandardMaterial color={accentColor} roughness={0.12} metalness={0.1} transparent opacity={0.86} /></mesh>
          {/* Metal barrel hoops */}
          {[0.24, 0.64].map((hy, i) => (
            <mesh key={i} position={[0, hy, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.965, 0.016, 8, 32]} />
              <meshStandardMaterial color="#4A4B56" metalness={0.6} roughness={0.35} />
            </mesh>
          ))}
        </group>
      );

    case 'dog_house':
      return (
        <group>
          <RoundedBox args={[0.84, 0.62, 0.96]} radius={0.03} position={[0, 0.31, 0]} castShadow receiveShadow><meshStandardMaterial color={mainColor} {...matProps} /></RoundedBox>
          <mesh position={[0, 0.82, 0]} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[0.76, 0.48, 4]} /><meshStandardMaterial color={accentColor} roughness={0.85} /></mesh>
          <mesh position={[0, 0.24, 0.485]}><boxGeometry args={[0.32, 0.42, 0.02]} /><meshStandardMaterial color="#2E2B27" /></mesh>
        </group>
      );

    case 'gazebo_umbrella':
      return (
        <group>
          <mesh position={[0, 0.05, 0]} castShadow><cylinderGeometry args={[0.26, 0.28, 0.09, 18]} /><meshStandardMaterial color="#4A4B56" roughness={0.7} /></mesh>
          <mesh position={[0, 1.15, 0]} castShadow><cylinderGeometry args={[0.032, 0.038, 2.25, 10]} /><meshStandardMaterial color={accentColor} roughness={0.7} /></mesh>
          <mesh position={[0, 2.18, 0]} castShadow><coneGeometry args={[1.15, 0.45, 8]} /><meshStandardMaterial color={mainColor} {...matProps} roughness={0.9} /></mesh>
        </group>
      );

    default:
      return null;
  }
}
