# DREAM HOUSE — 3D Cozy Architecture & Interior Studio

A browser-based 3D house-building and interior-design game built with React, TypeScript, Three.js (`@react-three/fiber` + `@react-three/drei`), Zustand, Framer Motion, and Tailwind CSS.

## Quick Start

### Prerequisites
- Node.js 18+ (tested on Node v24.15.0)
- npm 9+

### Installation & Running

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (default: `http://localhost:5173`).

### Production Build

```bash
npm run build
npm run preview
```

## Key Dependencies

- **React 18 + TypeScript + Vite** — Application framework and fast bundler
- **Three.js + `@react-three/fiber` + `@react-three/drei`** — 3D WebGL scene, soft shadows, rounded procedural furniture, contact shadows, orbit camera
- **Zustand** — Reactive game state + command-style Undo/Redo history stack
- **Framer Motion** — Smooth transitions and drawer/toast animations
- **Tailwind CSS + Lucide React** — Minimalist warm-neutral UI panels and icons

## Project Structure

```
src/
  app/                  # Root App component & global keyboard shortcuts
  components/
    editor/             # TopToolbar, LeftToolDock, RightPropertiesPanel, BottomCatalogDrawer, BottomAtmosphereBar, ChallengeOverlay
    panels/             # MainMenu, ProjectCreator, MyProjectsModal, ChallengesModal, SettingsModal
    ui/                 # Toast notifications
  game/
    assets/             # 10-category furniture catalog (dimensions, colors, prices)
    building/           # Geometry helpers, wall opening cutouts, design challenges & scoring, starter showcase
    camera/             # Smooth OrbitControls camera rig (perspective/top-down/focus/reset)
    furniture/          # Cozy stylized 3D procedural furniture models with warm emissive lamps & fireplace
    materials/          # Curated cozy color palette & procedural CanvasTexture generator (herringbone, scalloped wallpaper, brick, tile, terrazzo)
    rooms/              # Automatic enclosed polygon room detection & floor rendering
    scene/              # DreamHouseScene (editor) & MenuDioramaScene (live main menu)
    walls/              # Segmented 3D walls with real door/window cutouts & cutaway support
  services/             # Versioned JSON localStorage persistence (ready for future FastAPI/PostgreSQL adapter)
  store/                # Zustand store with Undo/Redo, autosave, economy & challenge evaluation
  styles/               # Tailwind CSS + glass-panel theme utilities
  types/                # TypeScript domain models
```

## Implemented Features

- **Live 3D Main Menu** with gently rotating cozy diorama showcase, New Project, Continue Building, My Projects, Design Challenges, and Settings.
- **Project Creation** with configurable plot size (`12×12m`, `18×16m`, `24×22m`), landscape palette (`Sage Meadow`, `Warm Sand`, `Coastal Mist`, `Pine Glade`), lighting atmosphere (`Day`, `Golden Hour`, `Night`), budget, and optional Cozy Showcase starter room.
- **Interactive 3D Camera**: orbit drag, wheel zoom, pan, top-down blueprint mode, perspective mode, focus on selected object, camera reset, ground-clipping prevention.
- **Wall & Room Building System**:
  - Configurable grid with snap toggle (`0.25m`, `0.5m`, `1m`).
  - Chained wall drawing with live 3D length preview (`Esc` to finish).
  - Real 3D door and window cutouts (segmented wall geometry, frames, glass, optional drapes).
  - Automatic enclosed room detection with floor area calculation and customizable flooring (herringbone parquet, oak planks, ceramic tile, terrazzo, stone).
  - Wall editing (height, thickness, nudging, surface materials, colors, deletion).
  - Cutaway / Full / Low wall view modes + toggleable roof (`Gabled`, `Hip`, `Flat`).
- **Cozy Interior Design & Furniture**:
  - 28 stylized 3D models across all 10 categories (Living Room, Bedroom, Kitchen, Bathroom, Dining, Office, Lighting, Decoration, Storage, Outdoor).
  - Live placement ghost preview, rotation (`R` or panel), click-and-drag repositioning, scaling, elevation offset, duplication, deletion, and warm light toggles.
  - Cozy 24-swatch color palette and Paint tool.
- **Design Challenges & Deterministic Scoring**: 3 structured challenges with budget tracking, requirements, rule-based 100-point scoring breakdown, and local coin rewards.
- **Persistence & History**: Versioned JSON `localStorage` autosave + manual Save (`Ctrl+S`), project rename/duplicate/delete, and 60-step Undo/Redo (`Ctrl+Z` / `Ctrl+Y`).

## Known Limitations

- Single ground-floor construction in v1 (the data model already includes `floorIndex` for multi-story support).
- Roof geometry currently wraps the overall wall bounding box rather than arbitrary L-shaped roof pitches.
- Furniture assets are stylized procedural Three.js models (zero external network dependency); GLB/GLTF loader support can be plugged into `FurnitureMesh.tsx` without changing editor architecture.
- Persistence is local (`localStorage`); cloud accounts and sharing are deferred to Phase 4 (FastAPI + PostgreSQL).

## Next Development Steps

1. Multi-story construction with stairs and floor-level visibility switcher.
2. External GLB/GLTF asset pipeline with thumbnail renderer and search filter.
3. FastAPI + PostgreSQL backend for user accounts, cloud saving, and public house gallery.
