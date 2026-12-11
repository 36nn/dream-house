import React from 'react';
import { RoundedBox } from '@react-three/drei';

export interface ExtraModelProps {
  modelType: string;
  mainColor: string;
  accentColor: string;
  matProps: {
    roughness: number;
    metalness: number;
    transparent: boolean;
    opacity: number;
    emissive: string;
    emissiveIntensity: number;
  };
  isPreview: boolean;
  lightOn: boolean;
}

export function renderExtraFurnitureModel({
  modelType,
  mainColor,
  accentColor,
  matProps,
  isPreview,
  lightOn,
}: ExtraModelProps): React.ReactNode | null {
  switch (modelType) {
    // ================= LIVING ROOM =================
    case 'sofa_l_sectional':
      return (
        <group>
          {/* Main sofa section */}
          <RoundedBox args={[2.3, 0.28, 0.88]} radius={0.08} position={[0, 0.22, -0.42]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <RoundedBox args={[2.26, 0.56, 0.22]} radius={0.08} position={[0, 0.56, -0.76]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          {/* Chaise lounge arm extending forward on left */}
          <RoundedBox args={[0.92, 0.28, 1.05]} radius={0.08} position={[-0.69, 0.22, 0.45]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <RoundedBox args={[0.22, 0.44, 1.82]} radius={0.07} position={[-1.08, 0.46, 0.02]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <RoundedBox args={[0.22, 0.44, 0.86]} radius={0.07} position={[1.08, 0.46, -0.42]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          {/* Cushions */}
          {[-0.68, 0.02, 0.68].map((cx, i) => (
            <RoundedBox key={i} args={[0.64, 0.14, 0.72]} radius={0.05} position={[cx, 0.41, -0.38]} castShadow>
              <meshStandardMaterial color={mainColor} {...matProps} />
            </RoundedBox>
          ))}
          <RoundedBox args={[0.76, 0.14, 0.94]} radius={0.05} position={[-0.64, 0.41, 0.46]} castShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          {/* Throw pillows */}
          <RoundedBox args={[0.36, 0.34, 0.14]} radius={0.06} position={[-0.78, 0.58, -0.56]} rotation={[0.18, 0.3, 0]} castShadow>
            <meshStandardMaterial color={accentColor} {...matProps} />
          </RoundedBox>
          <RoundedBox args={[0.34, 0.32, 0.14]} radius={0.06} position={[0.74, 0.58, -0.56]} rotation={[0.18, -0.25, 0]} castShadow>
            <meshStandardMaterial color="#E8B84B" {...matProps} />
          </RoundedBox>
          {[[-1.0, -0.78], [1.0, -0.78], [-1.0, 0.86], [-0.32, 0.86], [1.0, -0.06]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.06, lz]} castShadow>
              <cylinderGeometry args={[0.032, 0.024, 0.12, 10]} />
              <meshStandardMaterial color="#4A4540" roughness={0.7} />
            </mesh>
          ))}
        </group>
      );

    case 'sofa_loveseat':
      return (
        <group>
          <RoundedBox args={[1.5, 0.28, 0.86]} radius={0.08} position={[0, 0.22, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <RoundedBox args={[1.46, 0.54, 0.22]} radius={0.08} position={[0, 0.56, -0.32]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <RoundedBox args={[0.2, 0.42, 0.84]} radius={0.07} position={[-0.68, 0.46, 0]} castShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <RoundedBox args={[0.2, 0.42, 0.84]} radius={0.07} position={[0.68, 0.46, 0]} castShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <RoundedBox args={[0.34, 0.32, 0.14]} radius={0.06} position={[-0.36, 0.58, -0.14]} rotation={[0.15, 0.2, 0]} castShadow>
            <meshStandardMaterial color={accentColor} {...matProps} />
          </RoundedBox>
          {[[-0.62, -0.32], [0.62, -0.32], [-0.62, 0.32], [0.62, 0.32]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.06, lz]} castShadow>
              <cylinderGeometry args={[0.03, 0.022, 0.12, 10]} />
              <meshStandardMaterial color="#4A4540" roughness={0.7} />
            </mesh>
          ))}
        </group>
      );

    case 'chair_boucle':
      return (
        <group>
          <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.38, 0.34, 0.22, 22]} />
            <meshStandardMaterial color={mainColor} {...matProps} />
          </mesh>
          <RoundedBox args={[0.74, 0.46, 0.22]} radius={0.1} position={[0, 0.62, -0.26]} castShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          {[[-0.24, -0.22], [0.24, -0.22], [-0.24, 0.22], [0.24, 0.22]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.13, lz]} castShadow>
              <cylinderGeometry args={[0.028, 0.022, 0.26, 10]} />
              <meshStandardMaterial color={accentColor} roughness={0.72} />
            </mesh>
          ))}
        </group>
      );

    case 'pouf_ottoman':
      return (
        <group>
          <mesh position={[0, 0.21, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.31, 0.32, 0.34, 24]} />
            <meshStandardMaterial color={mainColor} {...matProps} />
          </mesh>
          <mesh position={[0, 0.04, 0]} castShadow>
            <cylinderGeometry args={[0.27, 0.27, 0.06, 20]} />
            <meshStandardMaterial color={accentColor} roughness={0.7} />
          </mesh>
        </group>
      );

    case 'coffee_table_glass':
      return (
        <group>
          <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.46, 0.46, 0.03, 28]} />
            <meshStandardMaterial color={accentColor} transparent opacity={0.55} roughness={0.12} metalness={0.15} />
          </mesh>
          <mesh position={[0, 0.39, 0]}>
            <torusGeometry args={[0.46, 0.02, 10, 32]} />
            <meshStandardMaterial color={mainColor} roughness={0.35} metalness={0.65} />
          </mesh>
          {[0, 2.09, 4.18].map((ang, i) => (
            <mesh key={i} position={[Math.cos(ang) * 0.34, 0.2, Math.sin(ang) * 0.34]} castShadow>
              <cylinderGeometry args={[0.02, 0.02, 0.39, 10]} />
              <meshStandardMaterial color={mainColor} roughness={0.35} metalness={0.65} />
            </mesh>
          ))}
        </group>
      );

    case 'record_console':
      return (
        <group>
          <RoundedBox args={[1.32, 0.5, 0.46]} radius={0.03} position={[0, 0.48, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          {[[-0.56, -0.18], [0.56, -0.18], [-0.56, 0.18], [0.56, 0.18]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.12, lz]} castShadow>
              <cylinderGeometry args={[0.028, 0.02, 0.24, 8]} />
              <meshStandardMaterial color={mainColor} {...matProps} />
            </mesh>
          ))}
          {/* Turntable */}
          <RoundedBox args={[0.44, 0.08, 0.36]} radius={0.015} position={[-0.32, 0.77, 0]} castShadow>
            <meshStandardMaterial color={accentColor} roughness={0.5} />
          </RoundedBox>
          <mesh position={[-0.34, 0.82, 0]}>
            <cylinderGeometry args={[0.14, 0.14, 0.015, 22]} />
            <meshStandardMaterial color="#1F1D1A" roughness={0.35} />
          </mesh>
          {/* Vinyl sleeves standing */}
          {[0.18, 0.28, 0.38, 0.48].map((vx, i) => (
            <mesh key={i} position={[vx, 0.86, -0.02]} castShadow>
              <boxGeometry args={[0.03, 0.26, 0.26]} />
              <meshStandardMaterial color={['#D9865B', '#649073', '#E8B84B', '#7D8EC4'][i]} roughness={0.8} />
            </mesh>
          ))}
        </group>
      );

    // ================= BEDROOM =================
    case 'bed_single':
      return (
        <group>
          <RoundedBox args={[1.1, 0.26, 2.0]} radius={0.04} position={[0, 0.2, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <RoundedBox args={[1.12, 0.86, 0.1]} radius={0.04} position={[0, 0.48, -0.96]} castShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <RoundedBox args={[0.98, 0.22, 1.84]} radius={0.05} position={[0, 0.41, 0]} castShadow receiveShadow>
            <meshStandardMaterial color="#F5EFE6" roughness={0.92} />
          </RoundedBox>
          <RoundedBox args={[1.02, 0.16, 1.2]} radius={0.06} position={[0, 0.48, 0.26]} castShadow>
            <meshStandardMaterial color={accentColor} {...matProps} />
          </RoundedBox>
          <RoundedBox args={[0.64, 0.16, 0.38]} radius={0.06} position={[0, 0.58, -0.64]} rotation={[0.14, 0, 0]} castShadow>
            <meshStandardMaterial color="#FAF8F5" roughness={0.92} />
          </RoundedBox>
        </group>
      );

    case 'bed_canopy':
      return (
        <group>
          <RoundedBox args={[1.82, 0.28, 2.08]} radius={0.04} position={[0, 0.22, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          {/* 4 tall canopy posts */}
          {[[-0.86, -0.98], [0.86, -0.98], [-0.86, 0.98], [0.86, 0.98]].map(([px, pz], i) => (
            <mesh key={i} position={[px, 1.08, pz]} castShadow>
              <cylinderGeometry args={[0.04, 0.04, 2.12, 10]} />
              <meshStandardMaterial color={mainColor} {...matProps} />
            </mesh>
          ))}
          {/* Top canopy rails */}
          <mesh position={[0, 2.1, -0.98]} castShadow><boxGeometry args={[1.76, 0.06, 0.06]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          <mesh position={[0, 2.1, 0.98]} castShadow><boxGeometry args={[1.76, 0.06, 0.06]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          <mesh position={[-0.86, 2.1, 0]} castShadow><boxGeometry args={[0.06, 0.06, 1.98]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          <mesh position={[0.86, 2.1, 0]} castShadow><boxGeometry args={[0.06, 0.06, 1.98]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          {/* Draped sheer fabric top */}
          <RoundedBox args={[1.72, 0.04, 1.92]} radius={0.015} position={[0, 2.13, 0]}>
            <meshStandardMaterial color="#FAF6F0" transparent opacity={0.72} roughness={0.95} />
          </RoundedBox>
          <RoundedBox args={[1.68, 0.24, 1.92]} radius={0.06} position={[0, 0.44, 0]} castShadow>
            <meshStandardMaterial color="#F5EFE6" roughness={0.92} />
          </RoundedBox>
          <RoundedBox args={[1.72, 0.18, 1.24]} radius={0.06} position={[0, 0.51, 0.28]} castShadow>
            <meshStandardMaterial color={accentColor} {...matProps} />
          </RoundedBox>
          <RoundedBox args={[0.66, 0.18, 0.4]} radius={0.06} position={[-0.4, 0.62, -0.64]} castShadow><meshStandardMaterial color="#FAF8F5" roughness={0.92} /></RoundedBox>
          <RoundedBox args={[0.66, 0.18, 0.4]} radius={0.06} position={[0.4, 0.62, -0.64]} castShadow><meshStandardMaterial color="#FAF8F5" roughness={0.92} /></RoundedBox>
        </group>
      );

    case 'bed_bunk':
      return (
        <group>
          {[[-0.52, -0.96], [0.52, -0.96], [-0.52, 0.96], [0.52, 0.96]].map(([px, pz], i) => (
            <mesh key={i} position={[px, 0.94, pz]} castShadow>
              <boxGeometry args={[0.08, 1.88, 0.08]} />
              <meshStandardMaterial color={mainColor} {...matProps} />
            </mesh>
          ))}
          {[0.32, 1.32].map((by, idx) => (
            <group key={idx} position={[0, by, 0]}>
              <RoundedBox args={[1.06, 0.14, 1.96]} radius={0.03} castShadow>
                <meshStandardMaterial color={mainColor} {...matProps} />
              </RoundedBox>
              <RoundedBox args={[0.96, 0.16, 1.82]} radius={0.04} position={[0, 0.14, 0]} castShadow>
                <meshStandardMaterial color="#F5EFE6" roughness={0.92} />
              </RoundedBox>
              <RoundedBox args={[0.98, 0.12, 1.15]} radius={0.04} position={[0, 0.2, 0.24]} castShadow>
                <meshStandardMaterial color={idx === 0 ? accentColor : '#7D8EC4'} {...matProps} />
              </RoundedBox>
            </group>
          ))}
          {/* Ladder */}
          {[-0.18, 0.18].map((lx, i) => (
            <mesh key={i} position={[0.56, 0.9, 0.45 + lx]} castShadow>
              <cylinderGeometry args={[0.022, 0.022, 1.65, 8]} />
              <meshStandardMaterial color={mainColor} {...matProps} />
            </mesh>
          ))}
          {[0.35, 0.7, 1.05, 1.4].map((ry, i) => (
            <mesh key={i} position={[0.56, ry, 0.45]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.018, 0.018, 0.36, 8]} />
              <meshStandardMaterial color={mainColor} {...matProps} />
            </mesh>
          ))}
        </group>
      );

    case 'nightstand_drawer':
      return (
        <group>
          <RoundedBox args={[0.56, 0.46, 0.44]} radius={0.03} position={[0, 0.34, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          {[0.24, 0.44].map((dy, i) => (
            <mesh key={i} position={[0, dy, 0.23]} castShadow>
              <boxGeometry args={[0.12, 0.025, 0.03]} />
              <meshStandardMaterial color={accentColor} roughness={0.35} metalness={0.6} />
            </mesh>
          ))}
          {[[-0.22, -0.16], [0.22, -0.16], [-0.22, 0.16], [0.22, 0.16]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.06, lz]} castShadow>
              <cylinderGeometry args={[0.022, 0.018, 0.12, 8]} />
              <meshStandardMaterial color={accentColor} roughness={0.4} metalness={0.5} />
            </mesh>
          ))}
        </group>
      );

    case 'dresser_chest':
      return (
        <group>
          <RoundedBox args={[0.92, 1.12, 0.48]} radius={0.03} position={[0, 0.66, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          {[0.28, 0.54, 0.8, 1.04].map((dy, i) => (
            <group key={i} position={[0, dy, 0.25]}>
              <mesh position={[-0.18, 0, 0]}><sphereGeometry args={[0.022, 10, 10]} /><meshStandardMaterial color={accentColor} roughness={0.4} /></mesh>
              <mesh position={[0.18, 0, 0]}><sphereGeometry args={[0.022, 10, 10]} /><meshStandardMaterial color={accentColor} roughness={0.4} /></mesh>
            </group>
          ))}
          {[[-0.38, -0.18], [0.38, -0.18], [-0.38, 0.18], [0.38, 0.18]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.06, lz]} castShadow>
              <cylinderGeometry args={[0.028, 0.022, 0.12, 8]} />
              <meshStandardMaterial color={mainColor} {...matProps} />
            </mesh>
          ))}
        </group>
      );

    case 'mirror_arch':
      return (
        <group rotation={[-0.1, 0, 0]}>
          <RoundedBox args={[0.64, 1.68, 0.06]} radius={0.03} position={[0, 0.86, 0]} castShadow>
            <meshStandardMaterial color={mainColor} roughness={0.35} metalness={0.55} />
          </RoundedBox>
          <mesh position={[0, 0.86, 0.035]}>
            <planeGeometry args={[0.54, 1.56]} />
            <meshStandardMaterial color={accentColor} roughness={0.1} metalness={0.75} />
          </mesh>
        </group>
      );

    // ================= KITCHEN =================
    case 'kitchen_corner':
      return (
        <group>
          <RoundedBox args={[1.2, 0.84, 0.62]} radius={0.03} position={[0, 0.42, -0.3]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <RoundedBox args={[0.62, 0.84, 0.62]} radius={0.03} position={[-0.29, 0.42, 0.3]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <RoundedBox args={[1.24, 0.06, 0.66]} radius={0.02} position={[0, 0.87, -0.3]} castShadow>
            <meshStandardMaterial color={accentColor} roughness={0.5} />
          </RoundedBox>
          <RoundedBox args={[0.66, 0.06, 0.64]} radius={0.02} position={[-0.29, 0.87, 0.31]} castShadow>
            <meshStandardMaterial color={accentColor} roughness={0.5} />
          </RoundedBox>
        </group>
      );

    case 'kitchen_island':
      return (
        <group>
          <RoundedBox args={[1.76, 0.86, 0.72]} radius={0.03} position={[0, 0.43, -0.06]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <RoundedBox args={[1.84, 0.07, 0.92]} radius={0.025} position={[0, 0.89, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={accentColor} roughness={0.62} />
          </RoundedBox>
          {/* Two tucked bar stools */}
          {[-0.45, 0.45].map((sx, i) => (
            <group key={i} position={[sx, 0, 0.42]}>
              <mesh position={[0, 0.62, 0]} castShadow><cylinderGeometry args={[0.17, 0.16, 0.06, 18]} /><meshStandardMaterial color={accentColor} roughness={0.7} /></mesh>
              <mesh position={[0, 0.31, 0]} castShadow><cylinderGeometry args={[0.03, 0.04, 0.6, 10]} /><meshStandardMaterial color="#4A4B56" roughness={0.5} /></mesh>
            </group>
          ))}
        </group>
      );

    case 'kitchen_coffee_bar':
      return (
        <group>
          <RoundedBox args={[1.0, 0.84, 0.52]} radius={0.03} position={[0, 0.42, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <RoundedBox args={[1.04, 0.05, 0.56]} radius={0.02} position={[0, 0.87, 0]} castShadow>
            <meshStandardMaterial color="#F5EFE6" roughness={0.5} />
          </RoundedBox>
          {/* Retro Espresso Machine */}
          <RoundedBox args={[0.34, 0.32, 0.28]} radius={0.04} position={[-0.2, 1.06, -0.04]} castShadow>
            <meshStandardMaterial color={accentColor} roughness={0.35} metalness={0.25} />
          </RoundedBox>
          {/* Ceramic mugs */}
          {[0.18, 0.34].map((mx, i) => (
            <mesh key={i} position={[mx, 0.95, 0.04]} castShadow>
              <cylinderGeometry args={[0.05, 0.045, 0.1, 14]} />
              <meshStandardMaterial color="#FAF8F5" roughness={0.4} />
            </mesh>
          ))}
        </group>
      );

    case 'kitchen_pantry':
      return (
        <group>
          <RoundedBox args={[0.92, 1.96, 0.5]} radius={0.035} position={[0, 0.98, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <RoundedBox args={[0.78, 0.78, 0.04]} radius={0.02} position={[0, 1.44, 0.24]} castShadow>
            <meshStandardMaterial color={accentColor} roughness={0.7} />
          </RoundedBox>
          <mesh position={[-0.06, 0.95, 0.27]}><sphereGeometry args={[0.024, 10, 10]} /><meshStandardMaterial color="#C9A46B" metalness={0.6} roughness={0.3} /></mesh>
          <mesh position={[0.06, 0.95, 0.27]}><sphereGeometry args={[0.024, 10, 10]} /><meshStandardMaterial color="#C9A46B" metalness={0.6} roughness={0.3} /></mesh>
        </group>
      );

    case 'kitchen_wall_cab':
      return (
        <group position={[0, 1.45, 0]}>
          <RoundedBox args={[1.18, 0.68, 0.34]} radius={0.025} position={[0, 0.34, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <mesh position={[-0.08, 0.22, 0.19]}><cylinderGeometry args={[0.015, 0.015, 0.14, 8]} /><meshStandardMaterial color={accentColor} metalness={0.6} roughness={0.35} /></mesh>
          <mesh position={[0.08, 0.22, 0.19]}><cylinderGeometry args={[0.015, 0.015, 0.14, 8]} /><meshStandardMaterial color={accentColor} metalness={0.6} roughness={0.35} /></mesh>
        </group>
      );

    case 'kitchen_cart':
      return (
        <group>
          {[0.24, 0.54, 0.82].map((sy, i) => (
            <RoundedBox key={i} args={[0.72, 0.05, 0.46]} radius={0.015} position={[0, sy, 0]} castShadow>
              <meshStandardMaterial color={i === 2 ? accentColor : mainColor} {...matProps} />
            </RoundedBox>
          ))}
          {[[-0.32, -0.2], [0.32, -0.2], [-0.32, 0.2], [0.32, 0.2]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.42, lz]} castShadow>
              <cylinderGeometry args={[0.022, 0.022, 0.8, 8]} />
              <meshStandardMaterial color={mainColor} {...matProps} />
            </mesh>
          ))}
        </group>
      );

    case 'bar_stool':
      return (
        <group>
          <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.2, 0.19, 0.07, 20]} />
            <meshStandardMaterial color={accentColor} {...matProps} />
          </mesh>
          {[[-0.14, -0.14], [0.14, -0.14], [-0.14, 0.14], [0.14, 0.14]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.35, lz]} castShadow>
              <cylinderGeometry args={[0.02, 0.018, 0.7, 8]} />
              <meshStandardMaterial color={mainColor} {...matProps} />
            </mesh>
          ))}
          <mesh position={[0, 0.24, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.16, 0.014, 8, 20]} />
            <meshStandardMaterial color={mainColor} {...matProps} />
          </mesh>
        </group>
      );

    // ================= BATHROOM =================
    case 'shower_walkin':
      return (
        <group>
          <RoundedBox args={[1.08, 0.08, 1.08]} radius={0.02} position={[0, 0.04, 0]} receiveShadow>
            <meshStandardMaterial color="#F5EFE6" roughness={0.45} />
          </RoundedBox>
          {/* Glass walls */}
          <mesh position={[0.52, 1.08, 0]}>
            <boxGeometry args={[0.03, 2.02, 1.02]} />
            <meshStandardMaterial color={mainColor} transparent opacity={0.35} roughness={0.1} metalness={0.1} />
          </mesh>
          <mesh position={[0, 1.08, 0.52]}>
            <boxGeometry args={[1.02, 2.02, 0.03]} />
            <meshStandardMaterial color={mainColor} transparent opacity={0.35} roughness={0.1} metalness={0.1} />
          </mesh>
          {/* Dark metal frame corner post & shower head */}
          <mesh position={[0.52, 1.08, 0.52]} castShadow><boxGeometry args={[0.05, 2.06, 0.05]} /><meshStandardMaterial color={accentColor} roughness={0.4} metalness={0.5} /></mesh>
          <mesh position={[-0.36, 1.92, -0.36]} castShadow><cylinderGeometry args={[0.12, 0.1, 0.04, 16]} /><meshStandardMaterial color="#C9A46B" roughness={0.3} metalness={0.7} /></mesh>
        </group>
      );

    case 'bath_vanity_double':
      return (
        <group>
          <RoundedBox args={[1.62, 0.82, 0.52]} radius={0.03} position={[0, 0.41, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <RoundedBox args={[1.66, 0.06, 0.56]} radius={0.02} position={[0, 0.85, 0]} castShadow>
            <meshStandardMaterial color={accentColor} roughness={0.45} />
          </RoundedBox>
          {[-0.44, 0.44].map((bx, i) => (
            <mesh key={i} position={[bx, 0.94, 0]} castShadow>
              <cylinderGeometry args={[0.2, 0.16, 0.14, 20]} />
              <meshStandardMaterial color="#FAF8F5" roughness={0.35} />
            </mesh>
          ))}
        </group>
      );

    case 'bath_toilet':
      return (
        <group>
          <RoundedBox args={[0.42, 0.42, 0.22]} radius={0.05} position={[0, 0.6, -0.2]} castShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <mesh position={[0, 0.22, 0.04]} castShadow>
            <cylinderGeometry args={[0.18, 0.14, 0.42, 18]} />
            <meshStandardMaterial color={mainColor} {...matProps} />
          </mesh>
          <RoundedBox args={[0.38, 0.06, 0.46]} radius={0.03} position={[0, 0.44, 0.08]} castShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
        </group>
      );

    case 'towel_rack':
      return (
        <group rotation={[-0.14, 0, 0]}>
          {[-0.24, 0.24].map((lx, i) => (
            <mesh key={i} position={[lx, 0.74, 0]} castShadow>
              <cylinderGeometry args={[0.022, 0.022, 1.48, 10]} />
              <meshStandardMaterial color={mainColor} {...matProps} />
            </mesh>
          ))}
          {[0.4, 0.78, 1.16].map((ry, i) => (
            <group key={i} position={[0, ry, 0]}>
              <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
                <cylinderGeometry args={[0.018, 0.018, 0.48, 8]} />
                <meshStandardMaterial color={mainColor} {...matProps} />
              </mesh>
              {i > 0 && (
                <RoundedBox args={[0.34, 0.24, 0.06]} radius={0.02} position={[0, -0.1, 0.02]} castShadow>
                  <meshStandardMaterial color={i === 1 ? accentColor : '#FAF8F5'} roughness={0.94} />
                </RoundedBox>
              )}
            </group>
          ))}
        </group>
      );

    case 'bath_mat':
      return (
        <group>
          <RoundedBox args={[0.88, 0.026, 0.58]} radius={0.014} position={[0, 0.042, 0]} receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} roughness={0.96} />
          </RoundedBox>
          <RoundedBox args={[0.72, 0.014, 0.42]} radius={0.01} position={[0, 0.056, 0]} receiveShadow>
            <meshStandardMaterial color={accentColor} roughness={0.96} />
          </RoundedBox>
        </group>
      );

    case 'washer_dryer':
      return (
        <group>
          <RoundedBox args={[0.64, 0.86, 0.62]} radius={0.04} position={[0, 0.43, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <mesh position={[0, 0.42, 0.315]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.21, 0.21, 0.04, 24]} />
            <meshStandardMaterial color={accentColor} roughness={0.35} metalness={0.4} />
          </mesh>
          <mesh position={[0, 0.42, 0.34]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.16, 0.16, 0.01, 22]} />
            <meshStandardMaterial color="#3B4248" roughness={0.2} />
          </mesh>
        </group>
      );

    // ================= DINING =================
    case 'dining_family_6':
      return (
        <group>
          <RoundedBox args={[1.95, 0.07, 1.0]} radius={0.03} position={[0, 0.74, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          {[[-0.84, -0.4], [0.84, -0.4], [-0.84, 0.4], [0.84, 0.4]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.36, lz]} castShadow>
              <cylinderGeometry args={[0.036, 0.028, 0.72, 10]} />
              <meshStandardMaterial color={mainColor} {...matProps} />
            </mesh>
          ))}
          {/* 6 chairs */}
          {[
            [-0.55, 0.64, Math.PI],
            [0.55, 0.64, Math.PI],
            [-0.55, -0.64, 0],
            [0.55, -0.64, 0],
            [1.1, 0, -Math.PI / 2],
            [-1.1, 0, Math.PI / 2],
          ].map(([cx, cz, rot], i) => (
            <group key={i} position={[cx, 0, cz]} rotation={[0, rot, 0]}>
              <RoundedBox args={[0.4, 0.055, 0.4]} radius={0.02} position={[0, 0.44, 0]} castShadow>
                <meshStandardMaterial color={accentColor} roughness={0.85} />
              </RoundedBox>
              <RoundedBox args={[0.4, 0.4, 0.05]} radius={0.02} position={[0, 0.65, -0.18]} castShadow>
                <meshStandardMaterial color={mainColor} {...matProps} />
              </RoundedBox>
              {[[-0.15, -0.15], [0.15, -0.15], [-0.15, 0.15], [0.15, 0.15]].map(([lx, lz], j) => (
                <mesh key={j} position={[lx, 0.22, lz]} castShadow>
                  <cylinderGeometry args={[0.02, 0.016, 0.44, 8]} />
                  <meshStandardMaterial color={mainColor} {...matProps} />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      );

    case 'dining_bistro':
      return (
        <group>
          <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.46, 0.46, 0.06, 26]} />
            <meshStandardMaterial color={mainColor} {...matProps} />
          </mesh>
          <mesh position={[0, 0.37, 0]} castShadow>
            <cylinderGeometry args={[0.05, 0.07, 0.72, 12]} />
            <meshStandardMaterial color="#4A4B56" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.03, 0]} castShadow>
            <cylinderGeometry args={[0.26, 0.28, 0.05, 20]} />
            <meshStandardMaterial color="#4A4B56" roughness={0.5} />
          </mesh>
          {[-0.58, 0.58].map((cx, i) => (
            <group key={i} position={[cx, 0, 0]} rotation={[0, i === 0 ? Math.PI / 2 : -Math.PI / 2, 0]}>
              <mesh position={[0, 0.44, 0]} castShadow><cylinderGeometry args={[0.2, 0.2, 0.05, 18]} /><meshStandardMaterial color={accentColor} {...matProps} /></mesh>
              <RoundedBox args={[0.38, 0.36, 0.05]} radius={0.02} position={[0, 0.64, -0.17]} castShadow><meshStandardMaterial color={accentColor} {...matProps} /></RoundedBox>
              {[[-0.13, -0.13], [0.13, -0.13], [-0.13, 0.13], [0.13, 0.13]].map(([lx, lz], j) => (
                <mesh key={j} position={[lx, 0.22, lz]} castShadow><cylinderGeometry args={[0.018, 0.016, 0.44, 8]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
              ))}
            </group>
          ))}
        </group>
      );

    case 'dining_sideboard':
      return (
        <group>
          <RoundedBox args={[1.56, 0.64, 0.46]} radius={0.03} position={[0, 0.52, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          {[-0.48, 0, 0.48].map((dx, i) => (
            <RoundedBox key={i} args={[0.42, 0.52, 0.03]} radius={0.015} position={[dx, 0.52, 0.23]} castShadow>
              <meshStandardMaterial color={accentColor} roughness={0.78} />
            </RoundedBox>
          ))}
          {[[-0.68, -0.16], [0.68, -0.16], [-0.68, 0.16], [0.68, 0.16]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.1, lz]} castShadow><cylinderGeometry args={[0.028, 0.02, 0.2, 8]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          ))}
        </group>
      );

    case 'dining_chair_single':
      return (
        <group>
          <RoundedBox args={[0.44, 0.06, 0.44]} radius={0.02} position={[0, 0.44, 0]} castShadow>
            <meshStandardMaterial color={accentColor} roughness={0.85} />
          </RoundedBox>
          <RoundedBox args={[0.44, 0.42, 0.055]} radius={0.02} position={[0, 0.66, -0.19]} castShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          {[[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.22, lz]} castShadow><cylinderGeometry args={[0.022, 0.018, 0.44, 8]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          ))}
        </group>
      );

    case 'breakfast_bench':
      return (
        <group>
          <RoundedBox args={[1.46, 0.18, 0.52]} radius={0.06} position={[0, 0.42, 0.04]} castShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <RoundedBox args={[1.46, 0.42, 0.14]} radius={0.06} position={[0, 0.66, -0.2]} castShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          {[[-0.64, -0.18], [0.64, -0.18], [-0.64, 0.2], [0.64, 0.2]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.17, lz]} castShadow><cylinderGeometry args={[0.03, 0.024, 0.34, 8]} /><meshStandardMaterial color={accentColor} roughness={0.75} /></mesh>
          ))}
        </group>
      );

    case 'wine_cabinet':
      return (
        <group>
          <RoundedBox args={[0.8, 1.32, 0.4]} radius={0.03} position={[0, 0.66, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          {/* Wine bottles */}
          {[0.45, 0.72, 0.99].map((wy, r) =>
            [-0.22, 0, 0.22].map((wx, c) => (
              <mesh key={`${r}_${c}`} position={[wx, wy, 0.14]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.04, 0.04, 0.18, 10]} />
                <meshStandardMaterial color={accentColor} roughness={0.35} />
              </mesh>
            ))
          )}
        </group>
      );

    // ================= OFFICE =================
    case 'desk_l_corner':
      return (
        <group>
          <RoundedBox args={[1.6, 0.065, 0.66]} radius={0.02} position={[0, 0.74, -0.36]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <RoundedBox args={[0.66, 0.065, 0.78]} radius={0.02} position={[0.47, 0.74, 0.35]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          {[[-0.74, -0.62], [-0.74, -0.08], [0.74, -0.62], [0.74, 0.68], [0.2, 0.68]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.36, lz]} castShadow><cylinderGeometry args={[0.026, 0.026, 0.72, 8]} /><meshStandardMaterial color={accentColor} roughness={0.5} /></mesh>
          ))}
          <RoundedBox args={[0.58, 0.36, 0.04]} radius={0.02} position={[-0.1, 1.02, -0.5]} castShadow>
            <meshStandardMaterial color={accentColor} roughness={0.4} />
          </RoundedBox>
        </group>
      );

    case 'desk_dual_monitor':
      return (
        <group>
          <RoundedBox args={[1.52, 0.065, 0.72]} radius={0.02} position={[0, 0.74, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          {[[-0.7, -0.28], [0.7, -0.28], [-0.7, 0.28], [0.7, 0.28]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.36, lz]} castShadow><boxGeometry args={[0.05, 0.72, 0.05]} /><meshStandardMaterial color="#2E2B27" roughness={0.5} /></mesh>
          ))}
          {/* Dual curved monitors */}
          <RoundedBox args={[0.54, 0.34, 0.035]} radius={0.015} position={[-0.3, 1.02, -0.18]} rotation={[0, 0.16, 0]} castShadow>
            <meshStandardMaterial color="#2E2B27" roughness={0.35} />
          </RoundedBox>
          <RoundedBox args={[0.54, 0.34, 0.035]} radius={0.015} position={[0.3, 1.02, -0.18]} rotation={[0, -0.16, 0]} castShadow>
            <meshStandardMaterial color="#2E2B27" roughness={0.35} />
          </RoundedBox>
          {/* Glow accent strip */}
          <mesh position={[-0.3, 1.02, -0.158]} rotation={[0, 0.16, 0]}><planeGeometry args={[0.48, 0.28]} /><meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.3} /></mesh>
          <mesh position={[0.3, 1.02, -0.158]} rotation={[0, -0.16, 0]}><planeGeometry args={[0.48, 0.28]} /><meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.3} /></mesh>
        </group>
      );

    case 'drafting_table':
      return (
        <group>
          <RoundedBox args={[1.26, 0.055, 0.8]} radius={0.02} position={[0, 0.88, 0]} rotation={[0.22, 0, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          {[[-0.56, -0.26], [0.56, -0.26], [-0.56, 0.26], [0.56, 0.26]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.42, lz]} castShadow><cylinderGeometry args={[0.026, 0.026, 0.84, 8]} /><meshStandardMaterial color={accentColor} roughness={0.5} /></mesh>
          ))}
        </group>
      );

    case 'office_chair_ergo':
      return (
        <group>
          <RoundedBox args={[0.48, 0.09, 0.46]} radius={0.035} position={[0, 0.46, 0]} castShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <RoundedBox args={[0.46, 0.56, 0.09]} radius={0.04} position={[0, 0.78, -0.22]} castShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <mesh position={[0, 0.24, 0]} castShadow><cylinderGeometry args={[0.035, 0.035, 0.42, 10]} /><meshStandardMaterial color={accentColor} roughness={0.5} /></mesh>
          {[0, 1.25, 2.51, 3.77, 5.02].map((ang, i) => (
            <mesh key={i} position={[Math.cos(ang) * 0.16, 0.05, Math.sin(ang) * 0.16]} rotation={[0, -ang, 0]} castShadow>
              <boxGeometry args={[0.3, 0.04, 0.04]} />
              <meshStandardMaterial color={accentColor} roughness={0.5} />
            </mesh>
          ))}
        </group>
      );

    case 'file_cabinet':
      return (
        <group>
          <RoundedBox args={[0.44, 0.58, 0.5]} radius={0.025} position={[0, 0.32, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          {[0.18, 0.34, 0.5].map((dy, i) => (
            <mesh key={i} position={[0, dy, 0.26]}><boxGeometry args={[0.14, 0.025, 0.02]} /><meshStandardMaterial color={accentColor} roughness={0.4} metalness={0.4} /></mesh>
          ))}
        </group>
      );

    case 'easel_board':
      return (
        <group>
          <mesh position={[-0.24, 0.8, 0.06]} rotation={[0.1, 0, -0.12]} castShadow><cylinderGeometry args={[0.02, 0.02, 1.62, 8]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          <mesh position={[0.24, 0.8, 0.06]} rotation={[0.1, 0, 0.12]} castShadow><cylinderGeometry args={[0.02, 0.02, 1.62, 8]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          <mesh position={[0, 0.78, -0.22]} rotation={[-0.26, 0, 0]} castShadow><cylinderGeometry args={[0.02, 0.02, 1.6, 8]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          <RoundedBox args={[0.76, 0.62, 0.04]} radius={0.02} position={[0, 1.06, 0.1]} rotation={[-0.1, 0, 0]} castShadow>
            <meshStandardMaterial color={accentColor} roughness={0.9} />
          </RoundedBox>
        </group>
      );

    case 'reading_desk':
      return (
        <group>
          <RoundedBox args={[1.02, 0.06, 0.54]} radius={0.02} position={[0, 0.74, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          {[[-0.45, -0.22], [0.45, -0.22], [-0.45, 0.22], [0.45, 0.22]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.36, lz]} castShadow><cylinderGeometry args={[0.024, 0.018, 0.72, 8]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          ))}
          <RoundedBox args={[0.3, 0.04, 0.22]} radius={0.01} position={[0.18, 0.79, 0]} rotation={[0, -0.2, 0]} castShadow>
            <meshStandardMaterial color={accentColor} roughness={0.8} />
          </RoundedBox>
        </group>
      );

    case 'guitar_stand':
      return (
        <group>
          <mesh position={[0, 0.34, 0]} castShadow><cylinderGeometry args={[0.19, 0.19, 0.1, 20]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          <mesh position={[0, 0.54, 0]} castShadow><cylinderGeometry args={[0.14, 0.14, 0.1, 18]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          <mesh position={[0, 0.86, 0]} castShadow><boxGeometry args={[0.06, 0.54, 0.04]} /><meshStandardMaterial color={accentColor} roughness={0.6} /></mesh>
          <mesh position={[0, 0.4, 0.055]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.055, 0.055, 0.01, 16]} /><meshStandardMaterial color="#2E2B27" /></mesh>
        </group>
      );

    // ================= LIGHTING =================
    case 'lamp_arched':
      return (
        <group>
          <mesh position={[0, 0.05, -0.3]} castShadow><cylinderGeometry args={[0.2, 0.22, 0.1, 20]} /><meshStandardMaterial color="#EFE7DC" roughness={0.5} /></mesh>
          <mesh position={[0, 0.95, -0.3]} castShadow><cylinderGeometry args={[0.02, 0.022, 1.8, 10]} /><meshStandardMaterial color={mainColor} roughness={0.3} metalness={0.7} /></mesh>
          <mesh position={[0, 1.82, 0.06]} rotation={[Math.PI / 2.2, 0, 0]} castShadow><cylinderGeometry args={[0.018, 0.018, 0.78, 10]} /><meshStandardMaterial color={mainColor} roughness={0.3} metalness={0.7} /></mesh>
          <mesh position={[0, 1.62, 0.38]} castShadow>
            <sphereGeometry args={[0.16, 18, 14]} />
            <meshStandardMaterial color={accentColor} emissive="#FFD89A" emissiveIntensity={lightOn ? 1.15 : 0.05} roughness={0.4} />
          </mesh>
          {!isPreview && lightOn && <pointLight position={[0, 1.5, 0.38]} color="#FFD394" intensity={1.55} distance={6} decay={2} />}
        </group>
      );

    case 'lamp_mushroom':
      return (
        <group>
          <mesh position={[0, 0.14, 0]} castShadow><cylinderGeometry args={[0.06, 0.1, 0.26, 18]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          <mesh position={[0, 0.28, 0]} castShadow>
            <sphereGeometry args={[0.17, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
            <meshStandardMaterial color={accentColor} emissive="#FFD799" emissiveIntensity={lightOn ? 0.95 : 0.04} roughness={0.35} />
          </mesh>
          {!isPreview && lightOn && <pointLight position={[0, 0.26, 0]} color="#FFD696" intensity={1.1} distance={4.2} decay={2} />}
        </group>
      );

    case 'lamp_paper_lantern':
      return (
        <group>
          <mesh position={[0, 0.72, 0]} castShadow>
            <capsuleGeometry args={[0.19, 0.82, 10, 20]} />
            <meshStandardMaterial color={mainColor} emissive="#FFE3B3" emissiveIntensity={lightOn ? 0.95 : 0.04} roughness={0.92} />
          </mesh>
          {[0, 2.09, 4.18].map((ang, i) => (
            <mesh key={i} position={[Math.cos(ang) * 0.14, 0.14, Math.sin(ang) * 0.14]} castShadow>
              <cylinderGeometry args={[0.015, 0.015, 0.28, 8]} />
              <meshStandardMaterial color={accentColor} roughness={0.5} />
            </mesh>
          ))}
          {!isPreview && lightOn && <pointLight position={[0, 0.75, 0]} color="#FFE0A6" intensity={1.4} distance={5.5} decay={2} />}
        </group>
      );

    case 'lamp_banker':
      return (
        <group>
          <mesh position={[0, 0.03, 0]} castShadow><cylinderGeometry args={[0.1, 0.11, 0.05, 16]} /><meshStandardMaterial color={accentColor} metalness={0.65} roughness={0.3} /></mesh>
          <mesh position={[0, 0.18, -0.02]} castShadow><cylinderGeometry args={[0.015, 0.015, 0.28, 8]} /><meshStandardMaterial color={accentColor} metalness={0.65} roughness={0.3} /></mesh>
          <RoundedBox args={[0.26, 0.1, 0.14]} radius={0.03} position={[0, 0.34, 0.02]} castShadow>
            <meshStandardMaterial color={mainColor} emissive={mainColor} emissiveIntensity={lightOn ? 0.55 : 0.04} roughness={0.35} />
          </RoundedBox>
          {!isPreview && lightOn && <pointLight position={[0, 0.28, 0.04]} color="#FFE1A8" intensity={1.0} distance={3.8} decay={2} />}
        </group>
      );

    case 'candle_cluster':
      return (
        <group>
          <mesh position={[0, 0.02, 0]} castShadow><cylinderGeometry args={[0.16, 0.16, 0.03, 20]} /><meshStandardMaterial color={accentColor} roughness={0.7} /></mesh>
          {[[-0.06, 0.14, 0.03, 0.22], [0.06, 0.11, -0.04, 0.16], [0.02, 0.09, 0.07, 0.12]].map(([cx, cy, cz, h], i) => (
            <group key={i} position={[cx, cy, cz]}>
              <mesh castShadow><cylinderGeometry args={[0.042, 0.042, h, 14]} /><meshStandardMaterial color={mainColor} roughness={0.75} /></mesh>
              <mesh position={[0, h / 2 + 0.025, 0]}><coneGeometry args={[0.018, 0.045, 8]} /><meshStandardMaterial color="#FFCC66" emissive="#FF9933" emissiveIntensity={lightOn ? 2 : 0.05} /></mesh>
            </group>
          ))}
          {!isPreview && lightOn && <pointLight position={[0, 0.3, 0]} color="#FFB866" intensity={0.9} distance={3.5} decay={2} />}
        </group>
      );

    case 'lamp_sconce':
      return (
        <group>
          <mesh position={[0, 0.12, 0]} castShadow><cylinderGeometry args={[0.06, 0.11, 0.22, 16]} /><meshStandardMaterial color={mainColor} metalness={0.6} roughness={0.35} /></mesh>
          <mesh position={[0, 0.3, 0]} castShadow>
            <sphereGeometry args={[0.13, 20, 16]} />
            <meshStandardMaterial color={accentColor} emissive="#FFE2AD" emissiveIntensity={lightOn ? 1.05 : 0.05} roughness={0.4} />
          </mesh>
          {!isPreview && lightOn && <pointLight position={[0, 0.3, 0]} color="#FFE0A6" intensity={1.1} distance={4.2} decay={2} />}
        </group>
      );

    case 'lamp_garden_post':
      return (
        <group>
          <mesh position={[0, 0.56, 0]} castShadow><cylinderGeometry args={[0.04, 0.06, 1.12, 10]} /><meshStandardMaterial color={mainColor} roughness={0.5} /></mesh>
          <RoundedBox args={[0.24, 0.28, 0.24]} radius={0.03} position={[0, 1.2, 0]} castShadow>
            <meshStandardMaterial color={accentColor} emissive="#FFD584" emissiveIntensity={lightOn ? 1.2 : 0.05} roughness={0.4} />
          </RoundedBox>
          <mesh position={[0, 1.38, 0]} castShadow><coneGeometry args={[0.2, 0.12, 4]} /><meshStandardMaterial color={mainColor} roughness={0.5} /></mesh>
          {!isPreview && lightOn && <pointLight position={[0, 1.2, 0]} color="#FFD68A" intensity={1.45} distance={6.5} decay={2} />}
        </group>
      );

    // ================= DECORATION =================
    case 'rug_round_jute':
      return (
        <group>
          <mesh position={[0, 0.038, 0]} receiveShadow><cylinderGeometry args={[0.94, 0.94, 0.022, 32]} /><meshStandardMaterial color={mainColor} {...matProps} roughness={0.96} /></mesh>
          <mesh position={[0, 0.052, 0]} receiveShadow><cylinderGeometry args={[0.66, 0.66, 0.008, 30]} /><meshStandardMaterial color={accentColor} roughness={0.96} /></mesh>
        </group>
      );

    case 'rug_cloud':
      return (
        <group>
          {[[-0.42, 0, 0.44], [0, 0.08, 0.52], [0.44, -0.02, 0.42], [-0.18, -0.24, 0.38], [0.22, -0.22, 0.36]].map(([cx, cz, r], i) => (
            <mesh key={i} position={[cx, 0.042 + i * 0.0015, cz]} receiveShadow>
              <cylinderGeometry args={[r, r, 0.026, 22]} />
              <meshStandardMaterial color={mainColor} {...matProps} roughness={0.98} />
            </mesh>
          ))}
        </group>
      );

    case 'plant_fiddle':
      return (
        <group>
          <mesh position={[0, 0.22, 0]} castShadow><cylinderGeometry args={[0.22, 0.17, 0.44, 16]} /><meshStandardMaterial color={accentColor} roughness={0.78} /></mesh>
          <mesh position={[0, 0.85, 0]} castShadow><cylinderGeometry args={[0.04, 0.055, 1.0, 10]} /><meshStandardMaterial color="#7C5438" roughness={0.9} /></mesh>
          {[[0, 1.38, 0, 0.3], [0.24, 1.24, 0.14, 0.22], [-0.22, 1.28, -0.1, 0.24], [0.1, 1.56, -0.14, 0.22]].map(([px, py, pz, r], i) => (
            <mesh key={i} position={[px, py, pz]} castShadow><dodecahedronGeometry args={[r, 1]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          ))}
        </group>
      );

    case 'plant_stand_tier':
      return (
        <group>
          {[-0.28, 0, 0.28].map((sx, i) => {
            const h = [0.42, 0.78, 0.58][i];
            return (
              <group key={i} position={[sx, 0, 0]}>
                <mesh position={[0, h / 2, 0]} castShadow><cylinderGeometry args={[0.025, 0.03, h, 8]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
                <mesh position={[0, h, 0]} castShadow><cylinderGeometry args={[0.14, 0.14, 0.03, 16]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
                <mesh position={[0, h + 0.1, 0]} castShadow><cylinderGeometry args={[0.09, 0.07, 0.16, 12]} /><meshStandardMaterial color="#EFE7DC" roughness={0.7} /></mesh>
                <mesh position={[0, h + 0.24, 0]} castShadow><dodecahedronGeometry args={[0.12, 0]} /><meshStandardMaterial color={accentColor} roughness={0.85} /></mesh>
              </group>
            );
          })}
        </group>
      );

    case 'vase_duo':
      return (
        <group>
          <mesh position={[-0.08, 0.2, 0]} castShadow><capsuleGeometry args={[0.085, 0.2, 8, 16]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          <mesh position={[0.1, 0.13, 0.05]} castShadow><capsuleGeometry args={[0.065, 0.11, 8, 16]} /><meshStandardMaterial color={accentColor} roughness={0.5} /></mesh>
        </group>
      );

    case 'art_stand':
      return (
        <group rotation={[-0.08, 0, 0]}>
          <RoundedBox args={[0.74, 0.96, 0.05]} radius={0.02} position={[0, 0.5, 0]} castShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <mesh position={[0, 0.5, 0.03]}><planeGeometry args={[0.62, 0.84]} /><meshStandardMaterial color="#FAF5EC" roughness={0.9} /></mesh>
          <mesh position={[0, 0.54, 0.035]}><circleGeometry args={[0.2, 24]} /><meshStandardMaterial color={accentColor} roughness={0.85} /></mesh>
        </group>
      );

    case 'cat_tree':
      return (
        <group>
          <RoundedBox args={[0.64, 0.06, 0.64]} radius={0.02} position={[0, 0.03, 0]} castShadow receiveShadow><meshStandardMaterial color={mainColor} {...matProps} /></RoundedBox>
          <mesh position={[-0.14, 0.45, -0.1]} castShadow><cylinderGeometry args={[0.06, 0.06, 0.82, 12]} /><meshStandardMaterial color={accentColor} roughness={0.95} /></mesh>
          <mesh position={[0.18, 0.3, 0.12]} castShadow><cylinderGeometry args={[0.055, 0.055, 0.52, 12]} /><meshStandardMaterial color={accentColor} roughness={0.95} /></mesh>
          <RoundedBox args={[0.38, 0.34, 0.38]} radius={0.04} position={[0.14, 0.68, 0.1]} castShadow><meshStandardMaterial color={mainColor} {...matProps} /></RoundedBox>
          <mesh position={[-0.14, 0.9, -0.1]} castShadow><cylinderGeometry args={[0.24, 0.24, 0.07, 20]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
        </group>
      );

    case 'vintage_globe':
      return (
        <group>
          <mesh position={[0, 0.05, 0]} castShadow><cylinderGeometry args={[0.2, 0.22, 0.08, 18]} /><meshStandardMaterial color={accentColor} roughness={0.7} /></mesh>
          <mesh position={[0, 0.34, 0]} castShadow><cylinderGeometry args={[0.035, 0.045, 0.54, 10]} /><meshStandardMaterial color={accentColor} roughness={0.7} /></mesh>
          <mesh position={[0, 0.72, 0]} castShadow><sphereGeometry args={[0.22, 22, 18]} /><meshStandardMaterial color={mainColor} {...matProps} roughness={0.45} /></mesh>
        </group>
      );

    // ================= STORAGE =================
    case 'wardrobe_double':
      return (
        <group>
          <RoundedBox args={[1.52, 2.04, 0.58]} radius={0.04} position={[0, 1.02, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          {[-0.36, 0.36].map((dx, i) => (
            <mesh key={i} position={[dx, 1.12, 0.298]}>
              <planeGeometry args={[0.58, 1.48]} />
              <meshStandardMaterial color="#DCEEF2" transparent opacity={0.45} roughness={0.15} metalness={0.2} />
            </mesh>
          ))}
          <mesh position={[-0.06, 1.0, 0.31]}><cylinderGeometry args={[0.016, 0.016, 0.22, 8]} /><meshStandardMaterial color={accentColor} metalness={0.65} roughness={0.3} /></mesh>
          <mesh position={[0.06, 1.0, 0.31]}><cylinderGeometry args={[0.016, 0.016, 0.22, 8]} /><meshStandardMaterial color={accentColor} metalness={0.65} roughness={0.3} /></mesh>
        </group>
      );

    case 'cube_organizer':
      return (
        <group>
          <RoundedBox args={[1.42, 0.88, 0.4]} radius={0.025} position={[0, 0.44, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          {[-0.45, 0, 0.45].map((cx, i) =>
            [0.24, 0.64].map((cy, j) => (
              <RoundedBox key={`${i}_${j}`} args={[0.36, 0.32, 0.34]} radius={0.02} position={[cx, cy, 0.06]} castShadow>
                <meshStandardMaterial color={(i + j) % 2 === 0 ? accentColor : '#9DC7B5'} roughness={0.85} />
              </RoundedBox>
            ))
          )}
        </group>
      );

    case 'entry_shoe_bench':
      return (
        <group>
          <RoundedBox args={[1.08, 0.09, 0.4]} radius={0.03} position={[0, 0.46, 0]} castShadow>
            <meshStandardMaterial color={accentColor} roughness={0.9} />
          </RoundedBox>
          <RoundedBox args={[1.08, 0.05, 0.4]} radius={0.015} position={[0, 0.16, 0]} castShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          {[[-0.48, -0.16], [0.48, -0.16], [-0.48, 0.16], [0.48, 0.16]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.22, lz]} castShadow><boxGeometry args={[0.05, 0.44, 0.05]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          ))}
        </group>
      );

    case 'coat_rack':
      return (
        <group>
          <mesh position={[0, 0.9, 0]} castShadow><cylinderGeometry args={[0.032, 0.042, 1.78, 10]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          {[0, 2.09, 4.18].map((ang, i) => (
            <mesh key={i} position={[Math.cos(ang) * 0.16, 0.14, Math.sin(ang) * 0.16]} rotation={[Math.sin(ang) * 0.6, 0, -Math.cos(ang) * 0.6]} castShadow>
              <cylinderGeometry args={[0.022, 0.022, 0.34, 8]} />
              <meshStandardMaterial color={mainColor} {...matProps} />
            </mesh>
          ))}
          {[0, 1.57, 3.14, 4.71].map((ang, i) => (
            <mesh key={i} position={[Math.cos(ang) * 0.1, 1.68, Math.sin(ang) * 0.1]} rotation={[Math.sin(ang) * 0.7, 0, -Math.cos(ang) * 0.7]} castShadow>
              <cylinderGeometry args={[0.016, 0.016, 0.2, 8]} />
              <meshStandardMaterial color={accentColor} metalness={0.5} roughness={0.35} />
            </mesh>
          ))}
        </group>
      );

    case 'woven_baskets':
      return (
        <group>
          <mesh position={[-0.14, 0.2, 0]} castShadow><cylinderGeometry args={[0.18, 0.15, 0.38, 18]} /><meshStandardMaterial color={mainColor} {...matProps} roughness={0.94} /></mesh>
          <mesh position={[0.18, 0.14, 0.06]} castShadow><cylinderGeometry args={[0.14, 0.12, 0.26, 18]} /><meshStandardMaterial color={accentColor} roughness={0.94} /></mesh>
        </group>
      );

    case 'curio_cabinet':
      return (
        <group>
          <RoundedBox args={[0.94, 1.92, 0.42]} radius={0.04} position={[0, 0.96, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          {[0.55, 1.0, 1.45].map((sy, i) => (
            <RoundedBox key={i} args={[0.78, 0.04, 0.34]} radius={0.01} position={[0, sy, 0.06]} castShadow>
              <meshStandardMaterial color={accentColor} roughness={0.75} />
            </RoundedBox>
          ))}
        </group>
      );

    // ================= OUTDOOR =================
    case 'cypress_pine':
      return (
        <group>
          <mesh position={[0, 0.55, 0]} castShadow><cylinderGeometry args={[0.1, 0.16, 1.1, 10]} /><meshStandardMaterial color={accentColor} roughness={0.92} /></mesh>
          {[1.3, 1.95, 2.55].map((py, i) => (
            <mesh key={i} position={[0, py, 0]} castShadow>
              <coneGeometry args={[0.68 - i * 0.14, 1.05 - i * 0.1, 8]} />
              <meshStandardMaterial color={mainColor} {...matProps} />
            </mesh>
          ))}
        </group>
      );

    case 'flower_planter':
      return (
        <group>
          <RoundedBox args={[1.12, 0.42, 0.44]} radius={0.03} position={[0, 0.21, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          {[-0.34, 0, 0.34].map((fx, i) => (
            <group key={i} position={[fx, 0.5, 0]}>
              <mesh castShadow><dodecahedronGeometry args={[0.18, 0]} /><meshStandardMaterial color="#6B9966" roughness={0.85} /></mesh>
              <mesh position={[0, 0.14, 0.04]} castShadow><sphereGeometry args={[0.075, 10, 10]} /><meshStandardMaterial color={accentColor} roughness={0.8} /></mesh>
            </group>
          ))}
        </group>
      );

    case 'patio_set':
      return (
        <group>
          <mesh position={[0, 0.72, 0]} castShadow><cylinderGeometry args={[0.42, 0.42, 0.05, 22]} /><meshStandardMaterial color={accentColor} roughness={0.6} /></mesh>
          <mesh position={[0, 0.36, 0]} castShadow><cylinderGeometry args={[0.04, 0.05, 0.7, 10]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          {[-0.58, 0.58].map((cx, i) => (
            <group key={i} position={[cx, 0, 0]} rotation={[0, i === 0 ? Math.PI / 2 : -Math.PI / 2, 0]}>
              <RoundedBox args={[0.42, 0.06, 0.42]} radius={0.02} position={[0, 0.44, 0]} castShadow><meshStandardMaterial color={mainColor} {...matProps} /></RoundedBox>
              <RoundedBox args={[0.42, 0.38, 0.05]} radius={0.02} position={[0, 0.65, -0.18]} castShadow><meshStandardMaterial color={mainColor} {...matProps} /></RoundedBox>
              {[[-0.15, -0.15], [0.15, -0.15], [-0.15, 0.15], [0.15, 0.15]].map(([lx, lz], j) => (
                <mesh key={j} position={[lx, 0.22, lz]} castShadow><cylinderGeometry args={[0.018, 0.016, 0.44, 8]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
              ))}
            </group>
          ))}
        </group>
      );

    case 'sun_lounger':
      return (
        <group>
          <RoundedBox args={[0.72, 0.1, 1.32]} radius={0.03} position={[0, 0.3, 0.26]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <RoundedBox args={[0.72, 0.1, 0.66]} radius={0.03} position={[0, 0.48, -0.62]} rotation={[0.55, 0, 0]} castShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <RoundedBox args={[0.64, 0.07, 1.24]} radius={0.03} position={[0, 0.39, 0.26]} castShadow>
            <meshStandardMaterial color={accentColor} roughness={0.92} />
          </RoundedBox>
          <RoundedBox args={[0.64, 0.07, 0.6]} radius={0.03} position={[0, 0.56, -0.58]} rotation={[0.55, 0, 0]} castShadow>
            <meshStandardMaterial color={accentColor} roughness={0.92} />
          </RoundedBox>
          {[[-0.3, -0.6], [0.3, -0.6], [-0.3, 0.8], [0.3, 0.8]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.14, lz]} castShadow><boxGeometry args={[0.05, 0.28, 0.05]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          ))}
        </group>
      );

    case 'garden_pergola':
      return (
        <group>
          {[[-0.95, -0.26], [0.95, -0.26], [-0.95, 0.26], [0.95, 0.26]].map(([px, pz], i) => (
            <mesh key={i} position={[px, 1.15, pz]} castShadow><boxGeometry args={[0.1, 2.3, 0.1]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          ))}
          <RoundedBox args={[2.16, 0.12, 0.72]} radius={0.02} position={[0, 2.32, 0]} castShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          {/* Trailing ivy clusters */}
          {[[-0.86, 2.36, 0.24], [0.82, 2.38, -0.2], [0, 2.4, 0.1]].map(([vx, vy, vz], i) => (
            <mesh key={i} position={[vx, vy, vz]} castShadow><dodecahedronGeometry args={[0.24, 0]} /><meshStandardMaterial color={accentColor} roughness={0.85} /></mesh>
          ))}
        </group>
      );

    case 'fire_pit':
      return (
        <group>
          <mesh position={[0, 0.22, 0]} castShadow receiveShadow><cylinderGeometry args={[0.52, 0.56, 0.42, 12]} /><meshStandardMaterial color={mainColor} {...matProps} roughness={0.92} /></mesh>
          <mesh position={[0, 0.38, 0]}><cylinderGeometry args={[0.38, 0.38, 0.1, 12]} /><meshStandardMaterial color="#3A3330" roughness={0.95} /></mesh>
          <mesh position={[0, 0.48, 0]} castShadow>
            <coneGeometry args={[0.2, 0.36, 7]} />
            <meshStandardMaterial color={accentColor} emissive="#FF8C32" emissiveIntensity={lightOn ? 1.85 : 0.05} />
          </mesh>
          {!isPreview && lightOn && <pointLight position={[0, 0.65, 0]} color="#FFAA55" intensity={1.8} distance={6.5} decay={2} />}
        </group>
      );

    case 'garden_bed':
      return (
        <group>
          <RoundedBox args={[1.42, 0.38, 0.78]} radius={0.025} position={[0, 0.19, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={mainColor} {...matProps} />
          </RoundedBox>
          <mesh position={[0, 0.36, 0]}><boxGeometry args={[1.3, 0.06, 0.66]} /><meshStandardMaterial color="#5E4534" roughness={0.96} /></mesh>
          {[-0.42, -0.14, 0.14, 0.42].map((hx, i) => (
            <mesh key={i} position={[hx, 0.46, (i % 2 === 0 ? 1 : -1) * 0.12]} castShadow>
              <dodecahedronGeometry args={[0.13, 0]} />
              <meshStandardMaterial color={accentColor} roughness={0.85} />
            </mesh>
          ))}
        </group>
      );

    case 'birdbath_fountain':
      return (
        <group>
          <mesh position={[0, 0.06, 0]} castShadow><cylinderGeometry args={[0.24, 0.28, 0.1, 18]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          <mesh position={[0, 0.44, 0]} castShadow><cylinderGeometry args={[0.09, 0.13, 0.68, 16]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          <mesh position={[0, 0.82, 0]} castShadow><cylinderGeometry args={[0.36, 0.16, 0.14, 22]} /><meshStandardMaterial color={mainColor} {...matProps} /></mesh>
          <mesh position={[0, 0.895, 0]}><cylinderGeometry args={[0.3, 0.3, 0.02, 20]} /><meshStandardMaterial color={accentColor} roughness={0.15} metalness={0.1} /></mesh>
        </group>
      );

    default:
      return null;
  }
}
