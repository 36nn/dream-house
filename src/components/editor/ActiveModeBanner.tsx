import React from 'react';
import { Check, X } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { useT } from '../../i18n/translations';

/**
 * Always-visible floating action pill whenever user is actively drawing walls
 * or placing openings/furniture, so they can always stop/cancel with one click
 * (even while side docks are auto-hidden).
 */
export const ActiveModeBanner: React.FC = () => {
  const activeTool = useGameStore((s) => s.activeTool);
  const wallDrawStart = useGameStore((s) => s.wallDrawStart);
  const setWallDrawStart = useGameStore((s) => s.setWallDrawStart);
  const setActiveTool = useGameStore((s) => s.setActiveTool);
  const t = useT();

  if (
    activeTool !== 'wall' &&
    activeTool !== 'floor' &&
    activeTool !== 'door' &&
    activeTool !== 'window'
  ) {
    return null;
  }

  return (
    <div className="fixed top-[68px] left-1/2 -translate-x-1/2 z-30 pointer-events-auto">
      <div className="dark-pill rounded-full px-3 py-1.5 shadow-pill flex items-center gap-2 text-xs text-cream-50">
        {activeTool === 'wall' && (
          <>
            <span className="font-semibold text-sage-300 pl-1">
              {t.drawingWalls}
            </span>
            <span className="text-cream-200/60 hidden sm:inline">
              ({t.rightClickHint})
            </span>

            {wallDrawStart && (
              <button
                onClick={() => setWallDrawStart(null)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-sage-500 hover:bg-sage-600 text-white font-semibold transition-colors"
              >
                <Check className="w-3.5 h-3.5" />
                {t.finishChain}
              </button>
            )}

            <button
              onClick={() => {
                setWallDrawStart(null);
                setActiveTool('select');
              }}
              className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-500/85 hover:bg-red-600 text-white font-semibold transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              {t.cancelPlacement}
            </button>
          </>
        )}

        {(activeTool === 'floor' || activeTool === 'door' || activeTool === 'window') && (
          <>
            <span className="font-semibold text-sage-300 pl-1">
              {activeTool === 'floor'
                ? wallDrawStart
                  ? t.drawingFloorNext
                  : t.drawingFloorStart
                : activeTool === 'door'
                ? t.toolDoor
                : `${t.toolWindow} · ${t.windowDragHint}`}
            </span>
            <button
              onClick={() => {
                setWallDrawStart(null);
                setActiveTool('select');
              }}
              className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-500/85 hover:bg-red-600 text-white font-semibold transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              {t.cancelPlacement}
            </button>
          </>
        )}
      </div>
    </div>
  );
};
