import React from 'react';
import {
  Compass,
  Eye,
  Grid,
  Home,
  Magnet,
  Moon,
  Sun,
  Sunrise,
} from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { LightingMood, WallViewMode } from '../../types/game';
import { useT } from '../../i18n/translations';

export const BottomAtmosphereBar: React.FC = () => {
  const lightingMood = useGameStore((s) => s.lightingMood);
  const setLightingMood = useGameStore((s) => s.setLightingMood);
  const wallViewMode = useGameStore((s) => s.wallViewMode);
  const setWallViewMode = useGameStore((s) => s.setWallViewMode);
  const cameraMode = useGameStore((s) => s.cameraMode);
  const setCameraMode = useGameStore((s) => s.setCameraMode);
  const settings = useGameStore((s) => s.settings);
  const updateSettings = useGameStore((s) => s.updateSettings);
  const roofVisible = useGameStore((s) => s.currentProject?.building.exterior.roofVisible ?? false);
  const updateExterior = useGameStore((s) => s.updateExterior);
  const activeTool = useGameStore((s) => s.activeTool);
  const t = useT();

  const cycleLighting = () => {
    const order: LightingMood[] = ['day', 'sunset', 'night'];
    const next = order[(order.indexOf(lightingMood) + 1) % order.length];
    setLightingMood(next);
  };

  const cycleWalls = () => {
    const order: WallViewMode[] = ['cutaway', 'full', 'low'];
    const next = order[(order.indexOf(wallViewMode) + 1) % order.length];
    setWallViewMode(next);
  };

  const lightLabel =
    lightingMood === 'day'
      ? t.lightingDay
      : lightingMood === 'sunset'
      ? t.lightingSunset
      : t.lightingNight;

  const wallLabel =
    wallViewMode === 'cutaway'
      ? t.wallsCutaway
      : wallViewMode === 'full'
      ? t.wallsFull
      : t.wallsLow;

  const bottomOffset = activeTool === 'furniture' ? 'bottom-[156px]' : 'bottom-4';

  return (
    <div
      className={`fixed left-1/2 -translate-x-1/2 ${bottomOffset} z-20 transition-all duration-200`}
    >
      <div className="dark-pill rounded-2xl px-2 py-1.5 shadow-pill flex items-center gap-1 text-cream-100">
        <button
          onClick={cycleLighting}
          title={lightLabel}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl hover:bg-white/10 text-xs font-medium transition-colors"
        >
          {lightingMood === 'day' && <Sun className="w-4 h-4 text-amber-300" />}
          {lightingMood === 'sunset' && <Sunrise className="w-4 h-4 text-orange-300" />}
          {lightingMood === 'night' && <Moon className="w-4 h-4 text-sky-300" />}
          <span className="hidden sm:inline">{lightLabel}</span>
        </button>

        <div className="h-4 w-px bg-white/15" />

        <button
          onClick={cycleWalls}
          title={wallLabel}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl hover:bg-white/10 text-xs font-medium transition-colors"
        >
          <Eye className="w-4 h-4 text-sage-300" />
          <span className="hidden sm:inline">{wallLabel}</span>
        </button>

        <button
          onClick={() => updateExterior({ roofVisible: !roofVisible })}
          title={t.toggleRoof}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium transition-colors ${
            roofVisible ? 'bg-sage-500 text-white' : 'hover:bg-white/10'
          }`}
        >
          <Home className="w-4 h-4" />
          <span className="hidden sm:inline">{t.roof}</span>
        </button>

        <button
          onClick={() =>
            setCameraMode(cameraMode === 'perspective' ? 'topdown' : 'perspective')
          }
          title={t.toggleCamera}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium transition-colors ${
            cameraMode === 'topdown' ? 'bg-sage-500 text-white' : 'hover:bg-white/10'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span className="hidden sm:inline">
            {cameraMode === 'topdown' ? t.viewTop : t.view3D}
          </span>
        </button>

        <div className="h-4 w-px bg-white/15" />

        <button
          onClick={() => updateSettings({ showGrid: !settings.showGrid })}
          title={t.toggleGrid}
          className={`p-1.5 rounded-xl transition-colors ${
            settings.showGrid ? 'bg-white/15 text-white' : 'text-cream-200/50 hover:bg-white/10'
          }`}
        >
          <Grid className="w-4 h-4" />
        </button>
        <button
          onClick={() => updateSettings({ snapToGrid: !settings.snapToGrid })}
          title={t.toggleSnap}
          className={`p-1.5 rounded-xl transition-colors ${
            settings.snapToGrid ? 'bg-white/15 text-white' : 'text-cream-200/50 hover:bg-white/10'
          }`}
        >
          <Magnet className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
