export type Vec2 = [number, number];
export type Vec3 = [number, number, number];

export type ScreenMode = 'menu' | 'create' | 'editor';

export type EditorTool =
  | 'select'
  | 'wall'
  | 'floor'
  | 'door'
  | 'window'
  | 'furniture'
  | 'paint'
  | 'erase';

export type LightingMood = 'day' | 'sunset' | 'night';

export type CameraMode = 'perspective' | 'topdown';

export type WallViewMode = 'full' | 'cutaway' | 'low';

export type PlotSizeKey = 'cozy' | 'standard' | 'estate';
export type PlotType = 'meadow' | 'desert' | 'coastal' | 'forest';
export type RoofStyle = 'flat' | 'gabled' | 'hip';

export type FurnitureCategory =
  | 'living'
  | 'bedroom'
  | 'kitchen'
  | 'bathroom'
  | 'dining'
  | 'office'
  | 'lighting'
  | 'decoration'
  | 'storage'
  | 'outdoor';

export type MaterialSurface = 'wall' | 'floor' | 'furniture' | 'roof' | 'trim';

export interface MaterialDef {
  id: string;
  name: string;
  surfaces: MaterialSurface[];
  color: string;
  secondaryColor?: string;
  roughness: number;
  metalness: number;
  pattern?:
    | 'solid'
    | 'herringbone'
    | 'planks'
    | 'wallpaper_scallop'
    | 'wallpaper_stripe'
    | 'brick'
    | 'tile'
    | 'terrazzo'
    | 'fabric'
    | 'stone'
    | 'rug_geo';
  price: number;
}

export interface WallOpening {
  id: string;
  type: 'door' | 'window';
  /** Normalized offset along wall length (0..1) */
  offset: number;
  width: number;
  height: number;
  sillHeight: number;
  frameColor: string;
  style: 'classic' | 'modern' | 'arch' | 'curtain';
  price: number;
}

export interface WallSegment {
  id: string;
  floorIndex: number;
  start: Vec2;
  end: Vec2;
  height: number;
  thickness: number;
  interiorMaterialId: string;
  interiorColor: string;
  exteriorMaterialId: string;
  exteriorColor: string;
  openings: WallOpening[];
}

export interface RoomData {
  id: string;
  floorIndex: number;
  name: string;
  polygon: Vec2[];
  area: number;
  centroid: Vec2;
  floorMaterialId: string;
  floorColor: string;
}

export interface FurnitureCatalogItem {
  id: string;
  name: string;
  category: FurnitureCategory;
  /** Width (X), Height (Y), Depth (Z) in meters */
  dimensions: Vec3;
  defaultColor: string;
  accentColor: string;
  defaultMaterialId: string;
  price: number;
  isLightSource?: boolean;
  isOutdoor?: boolean;
  isRug?: boolean;
  isWallMounted?: boolean;
  /** Small tabletop decor/lamps that auto-stack onto tables, counters, vanities, etc. */
  isSurfaceItem?: boolean;
  /** Height (in meters at scale=1) of this item's flat top surface that can hold tabletop items */
  surfaceHeight?: number;
  modelType: string;
}

export interface PlacedFurniture {
  id: string;
  catalogId: string;
  floorIndex: number;
  position: Vec3;
  rotationY: number;
  scale: number;
  color: string;
  accentColor: string;
  materialId: string;
  lightOn?: boolean;
}

export interface ExteriorSettings {
  roofVisible: boolean;
  roofStyle: RoofStyle;
  roofColor: string;
  foundationColor: string;
  backdropColor: string;
}

export interface PlotConfig {
  sizeKey: PlotSizeKey;
  width: number;
  depth: number;
  type: PlotType;
  environment: LightingMood;
}

export interface BuildingState {
  walls: WallSegment[];
  rooms: RoomData[];
  furniture: PlacedFurniture[];
  exterior: ExteriorSettings;
}

export interface ProjectData {
  version: number;
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  plot: PlotConfig;
  budget: number;
  spent: number;
  challengeId?: string | null;
  building: BuildingState;
}

export type SelectionTarget =
  | { kind: 'wall'; id: string }
  | { kind: 'opening'; wallId: string; id: string }
  | { kind: 'room'; id: string }
  | { kind: 'furniture'; id: string }
  | null;

export interface ChallengeRequirement {
  id: string;
  label: string;
  type: 'min_rooms' | 'min_area' | 'min_windows' | 'min_doors' | 'category_count' | 'max_budget' | 'min_lights';
  targetValue: number;
  category?: FurnitureCategory;
}

export interface DesignChallenge {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  budget: number;
  reward: number;
  plotSize: PlotSizeKey;
  plotType: PlotType;
  lighting: LightingMood;
  requirements: ChallengeRequirement[];
}

export interface ChallengeEvaluation {
  totalScore: number;
  passed: boolean;
  breakdown: {
    label: string;
    score: number;
    maxScore: number;
    passed: boolean;
    reason: string;
  }[];
}

export type Language = 'ru' | 'en';

export interface GraphicsSettings {
  language: Language;
  shadows: boolean;
  quality: 'high' | 'medium';
  showGrid: boolean;
  snapToGrid: boolean;
  gridSize: number;
  soundEnabled: boolean;
}
