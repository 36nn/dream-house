import { create } from 'zustand';
import {
  BuildingState,
  CameraMode,
  ChallengeEvaluation,
  EditorTool,
  ExteriorSettings,
  FurnitureCategory,
  GraphicsSettings,
  LightingMood,
  PlacedFurniture,
  ProjectData,
  RoomData,
  ScreenMode,
  SelectionTarget,
  Vec2,
  Vec3,
  WallOpening,
  WallSegment,
  WallViewMode,
} from '../types/game';
import { getCatalogItem } from '../game/assets/catalog';
import {
  canPlaceOpeningOnWall,
  createDefaultOpening,
  findCollidingFurniture,
  wallLength,
} from '../game/building/geometry';
import { detectRoomsFromWalls } from '../game/rooms/roomDetector';
import { createEmptyProject } from '../game/building/starterHouse';
import { DESIGN_CHALLENGES, evaluateChallenge } from '../game/building/challenges';
import { PlayerProfile, storageService } from '../services/storage';
import { getTranslations } from '../i18n/translations';

const MAX_HISTORY = 60;

function cloneBuilding(b: BuildingState): BuildingState {
  return JSON.parse(JSON.stringify(b));
}

function computeSpent(b: BuildingState): number {
  const wallCost = b.walls.reduce((acc, w) => {
    const len = wallLength(w.start, w.end);
    const openingsCost = w.openings.reduce((oa, o) => oa + o.price, 0);
    return acc + Math.round(len * 85) + openingsCost;
  }, 0);
  const furnCost = b.furniture.reduce((acc, f) => {
    const item = getCatalogItem(f.catalogId);
    return acc + (item?.price ?? 0);
  }, 0);
  return wallCost + furnCost;
}

interface CameraCommand {
  type: 'reset' | 'focus';
  target?: Vec3;
  nonce: number;
}

interface GameStore {
  // Navigation & modals
  screen: ScreenMode;
  showProjectsModal: boolean;
  showChallengesModal: boolean;
  showSettingsModal: boolean;
  toastMessage: string | null;

  // Player profile & saved projects
  profile: PlayerProfile;
  projects: ProjectData[];
  currentProject: ProjectData | null;
  saveStatus: 'saved' | 'saving' | 'unsaved';

  // Editor state
  activeTool: EditorTool;
  activeCategory: FurnitureCategory;
  selectedCatalogId: string | null;
  placingRotationY: number;
  selectedColor: string;
  selectedMaterialId: string;
  selection: SelectionTarget;
  wallDrawStart: Vec2 | null;
  isDraggingObject: boolean;
  activeFloor: number;

  // View & atmosphere
  cameraMode: CameraMode;
  wallViewMode: WallViewMode;
  lightingMood: LightingMood;
  cameraCommand: CameraCommand | null;

  // Settings
  settings: GraphicsSettings;

  // History (command-style building state stack)
  past: BuildingState[];
  future: BuildingState[];

  // Challenge evaluation modal state
  lastEvaluation: ChallengeEvaluation | null;

  // Actions
  setScreen: (screen: ScreenMode) => void;
  setModal: (modal: 'projects' | 'challenges' | 'settings', open: boolean) => void;
  showToast: (msg: string) => void;

  createNewProject: (params: {
    name: string;
    sizeKey: 'cozy' | 'standard' | 'estate';
    plotType: 'meadow' | 'desert' | 'coastal' | 'forest';
    environment: 'day' | 'sunset' | 'night';
    budget: number;
    challengeId?: string | null;
    withStarterRoom?: boolean;
  }) => void;
  loadProject: (id: string) => void;
  continueLastProject: () => void;
  saveCurrentProject: () => void;
  deleteProject: (id: string) => void;
  duplicateProject: (id: string) => void;
  renameProject: (id: string, name: string) => void;

  // Tool & selection
  setActiveTool: (tool: EditorTool) => void;
  setActiveCategory: (cat: FurnitureCategory) => void;
  selectCatalogItem: (catalogId: string | null) => void;
  rotatePlacingPreview: (delta?: number) => void;
  setSelectedColor: (color: string) => void;
  setSelectedMaterialId: (matId: string) => void;
  setSelection: (sel: SelectionTarget) => void;
  setWallDrawStart: (pt: Vec2 | null) => void;
  setIsDraggingObject: (dragging: boolean) => void;

  // View controls
  setCameraMode: (mode: CameraMode) => void;
  setWallViewMode: (mode: WallViewMode) => void;
  setLightingMood: (mood: LightingMood) => void;
  resetCamera: () => void;
  focusSelected: () => void;
  focusPoint: (pt: Vec3) => void;
  updateSettings: (partial: Partial<GraphicsSettings>) => void;

  // Building mutations (all recorded in history)
  commitBuildingMutation: (mutator: (draft: BuildingState) => void) => void;
  addWall: (start: Vec2, end: Vec2) => void;
  updateWall: (wallId: string, patch: Partial<WallSegment>) => void;
  moveWall: (wallId: string, dx: number, dz: number) => void;
  deleteWall: (wallId: string) => void;

  addOpeningToWall: (wallId: string, type: 'door' | 'window', offset: number, customWidth?: number) => boolean;
  updateOpening: (wallId: string, openingId: string, patch: Partial<WallOpening>) => void;
  deleteOpening: (wallId: string, openingId: string) => void;

  updateRoom: (roomId: string, patch: Partial<RoomData>) => void;
  addManualFloor: (start: Vec2, end: Vec2) => void;
  deleteRoom: (roomId: string) => void;

  placeFurniture: (catalogId: string, position: Vec3, rotationY?: number) => void;
  updateFurniture: (id: string, patch: Partial<PlacedFurniture>) => void;
  duplicateFurniture: (id: string) => void;
  deleteFurniture: (id: string) => void;

  updateExterior: (patch: Partial<ExteriorSettings>) => void;
  applyQuickColorToSelection: (color: string) => void;

  // History
  undo: () => void;
  redo: () => void;

  // Challenges
  startChallenge: (challengeId: string) => void;
  evaluateCurrentChallenge: () => ChallengeEvaluation | null;
  clearEvaluation: () => void;
}

let toastTimer: number | undefined;
let autosaveTimer: number | undefined;

export const useGameStore = create<GameStore>((set, get) => ({
  screen: 'menu',
  showProjectsModal: false,
  showChallengesModal: false,
  showSettingsModal: false,
  toastMessage: null,

  profile: storageService.loadProfile(),
  projects: storageService.listProjects(),
  currentProject: null,
  saveStatus: 'saved',

  activeTool: 'select',
  activeCategory: 'living',
  selectedCatalogId: null,
  placingRotationY: 0,
  selectedColor: '#5F8C71',
  selectedMaterialId: 'wall_sage_scallop',
  selection: null,
  wallDrawStart: null,
  isDraggingObject: false,
  activeFloor: 0,

  cameraMode: 'perspective',
  wallViewMode: 'cutaway',
  lightingMood: 'sunset',
  cameraCommand: null,

  settings: storageService.loadSettings(),

  past: [],
  future: [],
  lastEvaluation: null,

  setScreen: (screen) => set({ screen, wallDrawStart: null, selection: null }),

  setModal: (modal, open) => {
    if (modal === 'projects') set({ showProjectsModal: open, projects: storageService.listProjects() });
    if (modal === 'challenges') set({ showChallengesModal: open });
    if (modal === 'settings') set({ showSettingsModal: open });
  },

  showToast: (msg) => {
    window.clearTimeout(toastTimer);
    set({ toastMessage: msg });
    toastTimer = window.setTimeout(() => set({ toastMessage: null }), 2600);
  },

  createNewProject: (params) => {
    const project = createEmptyProject(params);
    project.spent = computeSpent(project.building);
    storageService.saveProject(project);
    set({
      currentProject: project,
      projects: storageService.listProjects(),
      screen: 'editor',
      lightingMood: params.environment,
      activeTool: params.withStarterRoom ? 'select' : 'wall',
      selection: null,
      wallDrawStart: null,
      past: [],
      future: [],
      saveStatus: 'saved',
      lastEvaluation: null,
      cameraCommand: { type: 'reset', nonce: Date.now() },
    });
    get().showToast(getTranslations(get().settings.language).toastCreated(project.name));
  },

  loadProject: (id) => {
    const projects = storageService.listProjects();
    const found = projects.find((p) => p.id === id);
    if (!found) return;
    set({
      currentProject: JSON.parse(JSON.stringify(found)),
      projects,
      screen: 'editor',
      showProjectsModal: false,
      lightingMood: found.plot.environment,
      activeTool: 'select',
      selection: null,
      wallDrawStart: null,
      past: [],
      future: [],
      saveStatus: 'saved',
      lastEvaluation: null,
      cameraCommand: { type: 'reset', nonce: Date.now() },
    });
    get().showToast(getTranslations(get().settings.language).toastLoaded(found.name));
  },

  continueLastProject: () => {
    const projects = storageService.listProjects();
    if (projects.length === 0) {
      set({ screen: 'create' });
      return;
    }
    const lastId = storageService.getLastProjectId();
    const target = projects.find((p) => p.id === lastId) ?? projects[0];
    get().loadProject(target.id);
  },

  saveCurrentProject: () => {
    const proj = get().currentProject;
    if (!proj) return;
    set({ saveStatus: 'saving' });
    storageService.saveProject(proj);
    set({
      projects: storageService.listProjects(),
      saveStatus: 'saved',
    });
    get().showToast(getTranslations(get().settings.language).toastSaved);
  },

  deleteProject: (id) => {
    storageService.deleteProject(id);
    const current = get().currentProject;
    set({
      projects: storageService.listProjects(),
      currentProject: current?.id === id ? null : current,
    });
    get().showToast(getTranslations(get().settings.language).toastDeleted);
  },

  duplicateProject: (id) => {
    const copy = storageService.duplicateProject(id);
    if (copy) {
      set({ projects: storageService.listProjects() });
      get().showToast(getTranslations(get().settings.language).toastDuplicated(copy.name));
    }
  },

  renameProject: (id, name) => {
    storageService.renameProject(id, name);
    const current = get().currentProject;
    set({
      projects: storageService.listProjects(),
      currentProject:
        current && current.id === id ? { ...current, name } : current,
    });
  },

  setActiveTool: (tool) =>
    set({
      activeTool: tool,
      wallDrawStart: null,
      selectedCatalogId: tool === 'furniture' ? get().selectedCatalogId ?? 'sofa_cozy' : null,
    }),

  setActiveCategory: (cat) => set({ activeCategory: cat }),

  selectCatalogItem: (catalogId) =>
    set({
      selectedCatalogId: catalogId,
      activeTool: catalogId ? 'furniture' : 'select',
      wallDrawStart: null,
    }),

  rotatePlacingPreview: (delta = Math.PI / 4) =>
    set((s) => ({ placingRotationY: (s.placingRotationY + delta) % (Math.PI * 2) })),

  setSelectedColor: (color) => set({ selectedColor: color }),
  setSelectedMaterialId: (matId) => set({ selectedMaterialId: matId }),
  setSelection: (selection) => set({ selection }),
  setWallDrawStart: (pt) => set({ wallDrawStart: pt }),
  setIsDraggingObject: (isDraggingObject) => set({ isDraggingObject }),

  setCameraMode: (cameraMode) => set({ cameraMode }),
  setWallViewMode: (wallViewMode) => set({ wallViewMode }),
  setLightingMood: (lightingMood) => {
    const proj = get().currentProject;
    if (proj) {
      const updated = {
        ...proj,
        plot: { ...proj.plot, environment: lightingMood },
      };
      set({ lightingMood, currentProject: updated });
      storageService.saveProject(updated);
    } else {
      set({ lightingMood });
    }
  },

  resetCamera: () =>
    set({ cameraCommand: { type: 'reset', nonce: Date.now() } }),

  focusPoint: (target) =>
    set({ cameraCommand: { type: 'focus', target, nonce: Date.now() } }),

  focusSelected: () => {
    const { selection, currentProject } = get();
    if (!selection || !currentProject) {
      get().resetCamera();
      return;
    }
    if (selection.kind === 'furniture') {
      const f = currentProject.building.furniture.find((i) => i.id === selection.id);
      if (f) get().focusPoint([f.position[0], f.position[1] + 0.6, f.position[2]]);
    } else if (selection.kind === 'wall') {
      const w = currentProject.building.walls.find((i) => i.id === selection.id);
      if (w) {
        get().focusPoint([
          (w.start[0] + w.end[0]) / 2,
          w.height / 2,
          (w.start[1] + w.end[1]) / 2,
        ]);
      }
    } else if (selection.kind === 'room') {
      const r = currentProject.building.rooms.find((i) => i.id === selection.id);
      if (r) get().focusPoint([r.centroid[0], 0.4, r.centroid[1]]);
    }
  },

  updateSettings: (partial) => {
    const next = { ...get().settings, ...partial };
    storageService.saveSettings(next);
    set({ settings: next });
  },

  commitBuildingMutation: (mutator) => {
    const proj = get().currentProject;
    if (!proj) return;
    const prevSnapshot = cloneBuilding(proj.building);
    const nextBuilding = cloneBuilding(proj.building);
    mutator(nextBuilding);

    const spent = computeSpent(nextBuilding);
    const updatedProject: ProjectData = {
      ...proj,
      spent,
      updatedAt: new Date().toISOString(),
      building: nextBuilding,
    };

    const nextPast = [...get().past, prevSnapshot].slice(-MAX_HISTORY);
    set({
      currentProject: updatedProject,
      past: nextPast,
      future: [],
      saveStatus: 'unsaved',
    });

    // Debounced autosave
    window.clearTimeout(autosaveTimer);
    autosaveTimer = window.setTimeout(() => {
      const latest = get().currentProject;
      if (latest) {
        storageService.saveProject(latest);
        set({ saveStatus: 'saved', projects: storageService.listProjects() });
      }
    }, 650);
  },

  addWall: (start, end) => {
    const len = wallLength(start, end);
    if (len < 0.4) {
      get().showToast(getTranslations(get().settings.language).toastWallTooShort);
      return;
    }
    const proj = get().currentProject;
    if (proj) {
      const blocker = findCollidingFurniture(start, end, proj.building.furniture, 0.22);
      if (blocker) {
        get().showToast(getTranslations(get().settings.language).toastWallBlockedByFurniture);
        return;
      }
    }
    const { activeFloor, selectedMaterialId, selectedColor } = get();
    const newWall: WallSegment = {
      id: `wall_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      floorIndex: activeFloor,
      start,
      end,
      height: 2.8,
      thickness: 0.22,
      interiorMaterialId: selectedMaterialId.startsWith('wall_')
        ? selectedMaterialId
        : 'wall_sage_scallop',
      interiorColor: selectedColor || '#5F8C71',
      exteriorMaterialId: 'wall_warm_plaster',
      exteriorColor: '#EFE7DC',
      openings: [],
    };
    get().commitBuildingMutation((draft) => {
      draft.walls.push(newWall);
      draft.rooms = detectRoomsFromWalls(draft.walls, draft.rooms, activeFloor);
    });
  },

  updateWall: (wallId, patch) => {
    get().commitBuildingMutation((draft) => {
      const w = draft.walls.find((x) => x.id === wallId);
      if (!w) return;
      Object.assign(w, patch);
      if (patch.start || patch.end) {
        draft.rooms = detectRoomsFromWalls(draft.walls, draft.rooms, w.floorIndex);
      }
    });
  },

  moveWall: (wallId, dx, dz) => {
    const proj = get().currentProject;
    if (!proj) return;
    const existing = proj.building.walls.find((x) => x.id === wallId);
    if (!existing) return;
    const nextStart: Vec2 = [
      Math.round((existing.start[0] + dx) * 100) / 100,
      Math.round((existing.start[1] + dz) * 100) / 100,
    ];
    const nextEnd: Vec2 = [
      Math.round((existing.end[0] + dx) * 100) / 100,
      Math.round((existing.end[1] + dz) * 100) / 100,
    ];
    if (findCollidingFurniture(nextStart, nextEnd, proj.building.furniture, existing.thickness)) {
      get().showToast(getTranslations(get().settings.language).toastWallBlockedByFurniture);
      return;
    }
    get().commitBuildingMutation((draft) => {
      const w = draft.walls.find((x) => x.id === wallId);
      if (!w) return;
      w.start = nextStart;
      w.end = nextEnd;
      draft.rooms = detectRoomsFromWalls(draft.walls, draft.rooms, w.floorIndex);
    });
  },

  deleteWall: (wallId) => {
    get().commitBuildingMutation((draft) => {
      draft.walls = draft.walls.filter((w) => w.id !== wallId);
      draft.rooms = detectRoomsFromWalls(draft.walls, draft.rooms, get().activeFloor);
    });
    const sel = get().selection;
    if (sel && ((sel.kind === 'wall' && sel.id === wallId) || (sel.kind === 'opening' && sel.wallId === wallId))) {
      set({ selection: null });
    }
  },

  addOpeningToWall: (wallId, type, offset, customWidth) => {
    const proj = get().currentProject;
    if (!proj) return false;
    const wall = proj.building.walls.find((w) => w.id === wallId);
    if (!wall) return false;
    const len = wallLength(wall.start, wall.end);
    const maxW = len - 0.28;
    if (maxW < 0.55) {
      get().showToast(getTranslations(get().settings.language).toastOpeningTooBig);
      return false;
    }
    const op = createDefaultOpening(type, offset);
    if (customWidth && customWidth >= 0.55) {
      op.width = Math.min(maxW, Math.round(customWidth * 20) / 20);
    } else if (op.width > maxW) {
      op.width = Math.round(maxW * 20) / 20;
    }
    // Clamp height to fit inside wall height
    if (op.sillHeight + op.height > wall.height - 0.12) {
      op.height = Math.max(0.5, wall.height - op.sillHeight - 0.12);
    }
    // Clamp offset so opening never protrudes past wall ends
    const minOff = (op.width / 2 + 0.14) / len;
    const maxOff = 1 - minOff;
    op.offset = Math.max(minOff, Math.min(maxOff, offset));

    if (!canPlaceOpeningOnWall(wall, op.offset, op.width)) {
      get().showToast(getTranslations(get().settings.language).toastNoWallSpace);
      return false;
    }
    get().commitBuildingMutation((draft) => {
      const target = draft.walls.find((w) => w.id === wallId);
      if (target) {
        target.openings.push(op);
      }
    });
    set({ selection: { kind: 'opening', wallId, id: op.id } });
    return true;
  },

  updateOpening: (wallId, openingId, patch) => {
    const proj = get().currentProject;
    if (!proj) return;
    const wall = proj.building.walls.find((w) => w.id === wallId);
    if (!wall) return;
    const existing = wall.openings.find((o) => o.id === openingId);
    if (!existing) return;

    const len = wallLength(wall.start, wall.end);
    const maxW = Math.max(0.55, len - 0.28);
    const nextWidth = Math.max(0.55, Math.min(maxW, patch.width ?? existing.width));
    const minOff = Math.min(0.5, (nextWidth / 2 + 0.14) / Math.max(0.1, len));
    const maxOff = Math.max(0.5, 1 - minOff);
    const nextOffset = Math.max(minOff, Math.min(maxOff, patch.offset ?? existing.offset));

    const nextSill = Math.max(
      existing.type === 'door' ? 0 : 0.1,
      Math.min(wall.height - 0.65, patch.sillHeight ?? existing.sillHeight)
    );
    const maxH = Math.max(0.5, wall.height - nextSill - 0.12);
    const nextHeight = Math.max(0.5, Math.min(maxH, patch.height ?? existing.height));

    if (!canPlaceOpeningOnWall(wall, nextOffset, nextWidth, openingId)) {
      get().showToast(getTranslations(get().settings.language).toastOpeningTooBig);
      return;
    }

    get().commitBuildingMutation((draft) => {
      const tw = draft.walls.find((w) => w.id === wallId);
      if (!tw) return;
      const op = tw.openings.find((o) => o.id === openingId);
      if (!op) return;
      Object.assign(op, patch, {
        width: Math.round(nextWidth * 20) / 20,
        offset: nextOffset,
        sillHeight: Math.round(nextSill * 20) / 20,
        height: Math.round(nextHeight * 20) / 20,
      });
    });
  },

  deleteOpening: (wallId, openingId) => {
    get().commitBuildingMutation((draft) => {
      const wall = draft.walls.find((w) => w.id === wallId);
      if (!wall) return;
      wall.openings = wall.openings.filter((o) => o.id !== openingId);
    });
    set({ selection: null });
  },

  updateRoom: (roomId, patch) => {
    get().commitBuildingMutation((draft) => {
      const r = draft.rooms.find((x) => x.id === roomId);
      if (r) Object.assign(r, patch);
    });
  },

  addManualFloor: (start, end) => {
    const minX = Math.min(start[0], end[0]);
    const maxX = Math.max(start[0], end[0]);
    const minZ = Math.min(start[1], end[1]);
    const maxZ = Math.max(start[1], end[1]);
    const w = maxX - minX;
    const d = maxZ - minZ;
    if (w < 0.4 || d < 0.4) return;
    const area = Math.round(w * d * 10) / 10;
    const { activeFloor, selectedMaterialId, selectedColor } = get();
    const newRoom: RoomData = {
      id: `manual_room_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      floorIndex: activeFloor,
      name: get().settings.language === 'ru' ? 'Комната' : 'Room',
      polygon: [
        [minX, minZ],
        [maxX, minZ],
        [maxX, maxZ],
        [minX, maxZ],
      ],
      area,
      centroid: [(minX + maxX) / 2, (minZ + maxZ) / 2],
      floorMaterialId: selectedMaterialId.startsWith('floor_')
        ? selectedMaterialId
        : 'floor_herringbone_honey',
      floorColor: selectedMaterialId.startsWith('floor_')
        ? selectedColor
        : '#C78A5B',
    };
    get().commitBuildingMutation((draft) => {
      draft.rooms.push(newRoom);
    });
    set({ selection: { kind: 'room', id: newRoom.id } });
  },

  deleteRoom: (roomId) => {
    get().commitBuildingMutation((draft) => {
      draft.rooms = draft.rooms.filter((r) => r.id !== roomId);
    });
    set({ selection: null });
  },

  placeFurniture: (catalogId, position, rotationY) => {
    const item = getCatalogItem(catalogId);
    if (!item) return;
    const placed: PlacedFurniture = {
      id: `furn_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      catalogId,
      floorIndex: get().activeFloor,
      position: [position[0], Math.max(0, position[1]), position[2]],
      rotationY: rotationY ?? get().placingRotationY,
      scale: 1,
      color: item.defaultColor,
      accentColor: item.accentColor,
      materialId: item.defaultMaterialId,
      lightOn: item.isLightSource ? true : undefined,
    };
    get().commitBuildingMutation((draft) => {
      draft.furniture.push(placed);
    });
    set({ selection: { kind: 'furniture', id: placed.id } });
  },

  updateFurniture: (id, patch) => {
    get().commitBuildingMutation((draft) => {
      const f = draft.furniture.find((x) => x.id === id);
      if (!f) return;
      if (patch.position) {
        patch.position = [patch.position[0], Math.max(0, patch.position[1]), patch.position[2]];
      }
      Object.assign(f, patch);
    });
  },

  duplicateFurniture: (id) => {
    const proj = get().currentProject;
    if (!proj) return;
    const orig = proj.building.furniture.find((f) => f.id === id);
    if (!orig) return;
    const copy: PlacedFurniture = {
      ...JSON.parse(JSON.stringify(orig)),
      id: `furn_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      position: [orig.position[0] + 0.8, orig.position[1], orig.position[2] + 0.8],
    };
    get().commitBuildingMutation((draft) => {
      draft.furniture.push(copy);
    });
    set({ selection: { kind: 'furniture', id: copy.id } });
    get().showToast(getTranslations(get().settings.language).toastItemDuplicated);
  },

  deleteFurniture: (id) => {
    get().commitBuildingMutation((draft) => {
      draft.furniture = draft.furniture.filter((f) => f.id !== id);
    });
    set({ selection: null });
  },

  updateExterior: (patch) => {
    get().commitBuildingMutation((draft) => {
      draft.exterior = { ...draft.exterior, ...patch };
    });
  },

  applyQuickColorToSelection: (color) => {
    const sel = get().selection;
    set({ selectedColor: color });
    if (!sel) return;
    if (sel.kind === 'wall') {
      get().updateWall(sel.id, { interiorColor: color });
    } else if (sel.kind === 'room') {
      get().updateRoom(sel.id, { floorColor: color });
    } else if (sel.kind === 'furniture') {
      get().updateFurniture(sel.id, { color });
    } else if (sel.kind === 'opening') {
      get().updateOpening(sel.wallId, sel.id, { frameColor: color });
    }
  },

  undo: () => {
    const { past, future, currentProject } = get();
    if (past.length === 0 || !currentProject) return;
    const previous = past[past.length - 1];
    const currentSnapshot = cloneBuilding(currentProject.building);
    const updated: ProjectData = {
      ...currentProject,
      spent: computeSpent(previous),
      building: previous,
    };
    set({
      currentProject: updated,
      past: past.slice(0, -1),
      future: [currentSnapshot, ...future].slice(0, MAX_HISTORY),
      selection: null,
    });
    storageService.saveProject(updated);
    get().showToast(getTranslations(get().settings.language).toastUndo);
  },

  redo: () => {
    const { past, future, currentProject } = get();
    if (future.length === 0 || !currentProject) return;
    const next = future[0];
    const currentSnapshot = cloneBuilding(currentProject.building);
    const updated: ProjectData = {
      ...currentProject,
      spent: computeSpent(next),
      building: next,
    };
    set({
      currentProject: updated,
      past: [...past, currentSnapshot].slice(-MAX_HISTORY),
      future: future.slice(1),
      selection: null,
    });
    storageService.saveProject(updated);
    get().showToast(getTranslations(get().settings.language).toastRedo);
  },

  startChallenge: (challengeId) => {
    const ch = DESIGN_CHALLENGES.find((c) => c.id === challengeId);
    if (!ch) return;
    set({ showChallengesModal: false });
    get().createNewProject({
      name: ch.title,
      sizeKey: ch.plotSize,
      plotType: ch.plotType,
      environment: ch.lighting,
      budget: ch.budget,
      challengeId: ch.id,
      withStarterRoom: false,
    });
  },

  evaluateCurrentChallenge: () => {
    const proj = get().currentProject;
    if (!proj || !proj.challengeId) return null;
    const ch = DESIGN_CHALLENGES.find((c) => c.id === proj.challengeId);
    if (!ch) return null;
    const result = evaluateChallenge(proj, ch);
    set({ lastEvaluation: result });

    if (result.passed) {
      const profile = get().profile;
      if (!profile.completedChallenges.includes(ch.id)) {
        const nextProfile: PlayerProfile = {
          coins: profile.coins + ch.reward,
          completedChallenges: [...profile.completedChallenges, ch.id],
        };
        storageService.saveProfile(nextProfile);
        set({ profile: nextProfile });
        get().showToast(getTranslations(get().settings.language).toastChallengeComplete(ch.reward));
      }
    }
    return result;
  },

  clearEvaluation: () => set({ lastEvaluation: null }),
}));
