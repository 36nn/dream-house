import React from 'react';
import {
  Armchair,
  DoorOpen,
  Eraser,
  Grid3X3,
  Layers,
  MousePointer2,
  Paintbrush,
  Square,
  WalletCards,
} from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { EditorTool } from '../../types/game';
import { useT } from '../../i18n/translations';

export const LeftToolDock: React.FC = () => {
  const activeTool = useGameStore((s) => s.activeTool);
  const setActiveTool = useGameStore((s) => s.setActiveTool);
  const wallDrawStart = useGameStore((s) => s.wallDrawStart);
  const isDraggingObject = useGameStore((s) => s.isDraggingObject);
  const setWallDrawStart = useGameStore((s) => s.setWallDrawStart);
  const rotatePlacingPreview = useGameStore((s) => s.rotatePlacingPreview);
  const rooms = useGameStore((s) => s.currentProject?.building.rooms ?? []);
  const t = useT();

  const autoHide = wallDrawStart !== null || isDraggingObject;

  const TOOLS: {
    id: EditorTool;
    label: string;
    hint: string;
    icon: React.FC<{ className?: string }>;
  }[] = [
    { id: 'select', label: t.toolSelect, hint: t.toolSelectHint, icon: MousePointer2 },
    { id: 'wall', label: t.toolWall, hint: t.toolWallHint, icon: Square },
    { id: 'floor', label: t.toolFloor, hint: t.toolFloorHint, icon: Layers },
    { id: 'door', label: t.toolDoor, hint: t.toolDoorHint, icon: DoorOpen },
    { id: 'window', label: t.toolWindow, hint: t.toolWindowHint, icon: Grid3X3 },
    { id: 'furniture', label: t.toolFurniture, hint: t.toolFurnitureHint, icon: Armchair },
    { id: 'paint', label: t.toolPaint, hint: t.toolPaintHint, icon: Paintbrush },
    { id: 'erase', label: t.toolErase, hint: t.toolEraseHint, icon: Eraser },
  ];

  return (
    <aside
      className={`fixed left-3 top-20 z-20 flex flex-col gap-2 pointer-events-none transition-all duration-200 ${
        autoHide ? 'opacity-0 -translate-x-12' : 'opacity-100 translate-x-0'
      }`}
    >
      <div
        className={`glass-panel rounded-2xl p-1.5 shadow-panel flex flex-col gap-1 ${
          autoHide ? 'pointer-events-none' : 'pointer-events-auto'
        }`}
      >
        {TOOLS.map((tool) => {
          const Icon = tool.icon;
          const isActive = activeTool === tool.id;
          return (
            <button
              key={tool.id}
              onClick={() => setActiveTool(tool.id)}
              title={tool.hint}
              className={`group relative flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-sage-500 text-white shadow-sm'
                  : 'text-charcoal-700 hover:bg-cream-200/80'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="hidden lg:inline">{tool.label}</span>
            </button>
          );
        })}
      </div>

      {activeTool === 'wall' && (
        <div className="glass-panel rounded-xl px-3 py-2 text-[11px] text-charcoal-700 max-w-[170px] shadow-soft pointer-events-auto">
          <p className="font-semibold text-sage-700 mb-0.5">{t.drawingWalls}</p>
          <p className="leading-snug text-charcoal-600">
            {wallDrawStart ? t.drawingWallsNext : t.drawingWallsStart}
          </p>
          {wallDrawStart && (
            <button
              onClick={() => setWallDrawStart(null)}
              className="mt-1.5 w-full py-1 rounded-lg bg-cream-200 hover:bg-cream-300 text-charcoal-800 font-semibold text-[11px]"
            >
              {t.finishChain}
            </button>
          )}
        </div>
      )}

      {activeTool === 'furniture' && (
        <div className="glass-panel rounded-xl px-3 py-2 text-[11px] text-charcoal-700 max-w-[170px] shadow-soft pointer-events-auto">
          <p className="font-semibold text-sage-700 mb-0.5">{t.placingItem}</p>
          <p className="leading-snug text-charcoal-600 mb-1.5">
            {t.placingItemHint}
          </p>
          <button
            onClick={() => rotatePlacingPreview(Math.PI / 4)}
            className="w-full py-1 rounded-lg bg-sage-100 hover:bg-sage-200 text-sage-700 font-semibold"
          >
            {t.rotate45}
          </button>
        </div>
      )}

      {rooms.length > 0 && (
        <div className="glass-panel rounded-xl px-3 py-2 text-[11px] text-charcoal-700 max-w-[170px] shadow-soft pointer-events-auto hidden md:block">
          <div className="flex items-center gap-1.5 font-semibold text-charcoal-800 mb-1">
            <WalletCards className="w-3.5 h-3.5 text-sage-600" />
            <span>
              {t.rooms} ({rooms.length})
            </span>
          </div>
          <div className="space-y-0.5 max-h-24 overflow-y-auto">
            {rooms.map((r) => (
              <div key={r.id} className="flex justify-between text-charcoal-600">
                <span className="truncate pr-1">{r.name}</span>
                <span className="font-medium shrink-0">{r.area} m²</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
};
