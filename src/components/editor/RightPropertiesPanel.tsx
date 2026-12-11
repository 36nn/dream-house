import React from 'react';
import {
  Copy,
  Lightbulb,
  Palette,
  RotateCw,
  Trash2,
  X,
} from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { COZY_PALETTE, MATERIALS_CATALOG } from '../../game/materials/catalog';
import { getCatalogItem } from '../../game/assets/catalog';
import { wallLength } from '../../game/building/geometry';
import { RoofStyle } from '../../types/game';
import { useT } from '../../i18n/translations';

export const RightPropertiesPanel: React.FC = () => {
  const project = useGameStore((s) => s.currentProject);
  const selection = useGameStore((s) => s.selection);
  const activeTool = useGameStore((s) => s.activeTool);
  const wallDrawStart = useGameStore((s) => s.wallDrawStart);
  const isDraggingObject = useGameStore((s) => s.isDraggingObject);
  const selectedColor = useGameStore((s) => s.selectedColor);
  const selectedMaterialId = useGameStore((s) => s.selectedMaterialId);

  const setSelection = useGameStore((s) => s.setSelection);
  const setSelectedMaterialId = useGameStore((s) => s.setSelectedMaterialId);
  const applyQuickColorToSelection = useGameStore((s) => s.applyQuickColorToSelection);
  const updateWall = useGameStore((s) => s.updateWall);
  const moveWall = useGameStore((s) => s.moveWall);
  const deleteWall = useGameStore((s) => s.deleteWall);
  const updateOpening = useGameStore((s) => s.updateOpening);
  const deleteOpening = useGameStore((s) => s.deleteOpening);
  const updateRoom = useGameStore((s) => s.updateRoom);
  const deleteRoom = useGameStore((s) => s.deleteRoom);
  const updateFurniture = useGameStore((s) => s.updateFurniture);
  const duplicateFurniture = useGameStore((s) => s.duplicateFurniture);
  const deleteFurniture = useGameStore((s) => s.deleteFurniture);
  const updateExterior = useGameStore((s) => s.updateExterior);
  const t = useT();

  if (!project) return null;

  // Auto-hide right palette & inspector whenever user is actively drawing, placing, or dragging
  const autoHide =
    isDraggingObject ||
    wallDrawStart !== null ||
    activeTool === 'wall' ||
    activeTool === 'floor' ||
    activeTool === 'door' ||
    activeTool === 'window' ||
    activeTool === 'furniture' ||
    activeTool === 'erase';

  const selectedWall =
    selection?.kind === 'wall'
      ? project.building.walls.find((w) => w.id === selection.id)
      : null;
  const selectedOpeningWall =
    selection?.kind === 'opening'
      ? project.building.walls.find((w) => w.id === selection.wallId)
      : null;
  const selectedOpening =
    selection?.kind === 'opening' && selectedOpeningWall
      ? selectedOpeningWall.openings.find((o) => o.id === selection.id)
      : null;
  const selectedRoom =
    selection?.kind === 'room'
      ? project.building.rooms.find((r) => r.id === selection.id)
      : null;
  const selectedFurniture =
    selection?.kind === 'furniture'
      ? project.building.furniture.find((f) => f.id === selection.id)
      : null;
  const selectedCatalog = selectedFurniture
    ? getCatalogItem(selectedFurniture.catalogId)
    : null;

  const wallMaterials = MATERIALS_CATALOG.filter((m) => m.surfaces.includes('wall'));
  const floorMaterials = MATERIALS_CATALOG.filter((m) => m.surfaces.includes('floor'));

  const roofLabels: Record<RoofStyle, string> = {
    gabled: t.roofGabled,
    hip: t.roofHip,
    flat: t.roofFlat,
  };

  const panelTitle = selectedFurniture
    ? (selectedCatalog && t.furnitureNames[selectedCatalog.id]) ??
      selectedCatalog?.name ??
      t.toolFurniture
    : selectedWall
    ? t.wallProperties
    : selectedOpening
    ? selectedOpening.type === 'door'
      ? t.doorProperties
      : t.windowProperties
    : selectedRoom
    ? t.roomProperties
    : activeTool === 'paint'
    ? t.paintMaterials
    : t.exteriorPalette;

  return (
    <aside
      className={`fixed right-3 top-20 z-20 w-[258px] max-h-[calc(100vh-11rem)] overflow-y-auto glass-panel rounded-2xl p-3.5 shadow-panel space-y-3.5 transition-all duration-200 ${
        autoHide
          ? 'opacity-0 translate-x-12 pointer-events-none'
          : 'opacity-100 translate-x-0 pointer-events-auto'
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-charcoal-700">
          <Palette className="w-3.5 h-3.5 text-sage-600" />
          <span className="truncate">{panelTitle}</span>
        </div>
        {selection && (
          <button
            onClick={() => setSelection(null)}
            className="p-1 rounded-lg hover:bg-cream-200 text-charcoal-600"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* WALL INSPECTOR */}
      {selectedWall && (
        <div className="space-y-3 text-xs">
          <div className="flex justify-between text-charcoal-600 bg-cream-100 rounded-xl px-2.5 py-1.5">
            <span>{t.length}</span>
            <span className="font-semibold text-charcoal-800">
              {wallLength(selectedWall.start, selectedWall.end).toFixed(2)} m
            </span>
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span className="text-charcoal-600">{t.height}</span>
              <span className="font-semibold">{selectedWall.height.toFixed(1)} m</span>
            </div>
            <input
              type="range"
              min={1.8}
              max={4.0}
              step={0.1}
              value={selectedWall.height}
              onChange={(e) =>
                updateWall(selectedWall.id, { height: parseFloat(e.target.value) })
              }
              className="w-full accent-sage-500"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span className="text-charcoal-600">{t.thickness}</span>
              <span className="font-semibold">{selectedWall.thickness.toFixed(2)} m</span>
            </div>
            <input
              type="range"
              min={0.14}
              max={0.4}
              step={0.02}
              value={selectedWall.thickness}
              onChange={(e) =>
                updateWall(selectedWall.id, { thickness: parseFloat(e.target.value) })
              }
              className="w-full accent-sage-500"
            />
          </div>

          <div>
            <span className="text-charcoal-600 block mb-1">{t.moveWall}</span>
            <div className="grid grid-cols-4 gap-1">
              <button onClick={() => moveWall(selectedWall.id, -0.5, 0)} className="py-1 rounded-lg bg-cream-200 hover:bg-cream-300 font-semibold">←</button>
              <button onClick={() => moveWall(selectedWall.id, 0.5, 0)} className="py-1 rounded-lg bg-cream-200 hover:bg-cream-300 font-semibold">→</button>
              <button onClick={() => moveWall(selectedWall.id, 0, -0.5)} className="py-1 rounded-lg bg-cream-200 hover:bg-cream-300 font-semibold">↑</button>
              <button onClick={() => moveWall(selectedWall.id, 0, 0.5)} className="py-1 rounded-lg bg-cream-200 hover:bg-cream-300 font-semibold">↓</button>
            </div>
          </div>

          <div>
            <span className="text-charcoal-600 block mb-1.5">{t.wallSurface}</span>
            <div className="grid grid-cols-2 gap-1.5">
              {wallMaterials.map((m) => (
                <button
                  key={m.id}
                  onClick={() =>
                    updateWall(selectedWall.id, {
                      interiorMaterialId: m.id,
                      interiorColor: m.color,
                    })
                  }
                  className={`flex items-center gap-1.5 p-1.5 rounded-xl border text-left transition-all ${
                    selectedWall.interiorMaterialId === m.id
                      ? 'border-sage-500 bg-sage-50'
                      : 'border-cream-300/70 bg-white/70 hover:bg-white'
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-md shrink-0 border border-black/10"
                    style={{ backgroundColor: m.color }}
                  />
                  <span className="truncate text-[11px] font-medium">
                    {t.materialNames[m.id] ?? m.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => deleteWall(selectedWall.id)}
            className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-semibold transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" /> {t.deleteWall}
          </button>
        </div>
      )}

      {/* OPENING INSPECTOR */}
      {selectedOpening && selectedOpeningWall && (() => {
        const wLen = wallLength(selectedOpeningWall.start, selectedOpeningWall.end);
        const maxOpW = Math.max(0.6, Math.round((wLen - 0.28) * 20) / 20);
        const maxOpH = Math.max(
          0.5,
          Math.round((selectedOpeningWall.height - selectedOpening.sillHeight - 0.12) * 20) / 20
        );
        const maxSill = Math.max(
          0.1,
          Math.round((selectedOpeningWall.height - selectedOpening.height - 0.12) * 20) / 20
        );
        return (
        <div className="space-y-3 text-xs">
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-charcoal-600">{t.width}</span>
              <span className="font-semibold">{selectedOpening.width.toFixed(2)} m</span>
            </div>
            <input
              type="range"
              min={0.6}
              max={maxOpW}
              step={0.05}
              value={Math.min(selectedOpening.width, maxOpW)}
              onChange={(e) =>
                updateOpening(selectedOpeningWall.id, selectedOpening.id, {
                  width: parseFloat(e.target.value),
                })
              }
              className="w-full accent-sage-500"
            />
          </div>

          {selectedOpening.type === 'window' && (
            <>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-charcoal-600">{t.height}</span>
                  <span className="font-semibold">{selectedOpening.height.toFixed(2)} m</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={maxOpH}
                  step={0.05}
                  value={Math.min(selectedOpening.height, maxOpH)}
                  onChange={(e) =>
                    updateOpening(selectedOpeningWall.id, selectedOpening.id, {
                      height: parseFloat(e.target.value),
                    })
                  }
                  className="w-full accent-sage-500"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-charcoal-600">{t.sillHeight}</span>
                  <span className="font-semibold">{selectedOpening.sillHeight.toFixed(2)} m</span>
                </div>
                <input
                  type="range"
                  min={0.1}
                  max={maxSill}
                  step={0.05}
                  value={Math.min(selectedOpening.sillHeight, maxSill)}
                  onChange={(e) =>
                    updateOpening(selectedOpeningWall.id, selectedOpening.id, {
                      sillHeight: parseFloat(e.target.value),
                    })
                  }
                  className="w-full accent-sage-500"
                />
              </div>
            </>
          )}

          <div>
            <div className="flex justify-between mb-1">
              <span className="text-charcoal-600">{t.positionOnWall}</span>
              <span className="font-semibold">{Math.round(selectedOpening.offset * 100)}%</span>
            </div>
            <input
              type="range"
              min={0.1}
              max={0.9}
              step={0.02}
              value={selectedOpening.offset}
              onChange={(e) =>
                updateOpening(selectedOpeningWall.id, selectedOpening.id, {
                  offset: parseFloat(e.target.value),
                })
              }
              className="w-full accent-sage-500"
            />
          </div>

          {selectedOpening.type === 'window' && (
            <div>
              <span className="text-charcoal-600 block mb-1">{t.windowStyle}</span>
              <div className="grid grid-cols-2 gap-1.5">
                {(['curtain', 'modern'] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() =>
                      updateOpening(selectedOpeningWall.id, selectedOpening.id, {
                        style: st,
                      })
                    }
                    className={`py-1.5 rounded-xl border font-medium ${
                      selectedOpening.style === st
                        ? 'border-sage-500 bg-sage-50 text-sage-700'
                        : 'border-cream-300 bg-white/70'
                    }`}
                  >
                    {st === 'curtain' ? t.withCurtains : t.cleanFrame}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={() => deleteOpening(selectedOpeningWall.id, selectedOpening.id)}
            className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-semibold"
          >
            <Trash2 className="w-3.5 h-3.5" />{' '}
            {selectedOpening.type === 'door' ? t.removeDoor : t.removeWindow}
          </button>
        </div>
        );
      })()}

      {/* ROOM INSPECTOR */}
      {selectedRoom && (
        <div className="space-y-3 text-xs">
          <div>
            <span className="text-charcoal-600 block mb-1">{t.roomName}</span>
            <input
              value={selectedRoom.name}
              onChange={(e) => updateRoom(selectedRoom.id, { name: e.target.value })}
              className="w-full px-2.5 py-1.5 rounded-xl bg-white border border-cream-300 text-charcoal-800 font-medium outline-none focus:border-sage-500"
            />
          </div>

          <div className="flex justify-between text-charcoal-600 bg-cream-100 rounded-xl px-2.5 py-1.5">
            <span>{t.floorArea}</span>
            <span className="font-semibold text-charcoal-800">{selectedRoom.area} m²</span>
          </div>

          <div>
            <span className="text-charcoal-600 block mb-1.5">{t.floorMaterial}</span>
            <div className="grid grid-cols-2 gap-1.5">
              {floorMaterials.map((m) => (
                <button
                  key={m.id}
                  onClick={() =>
                    updateRoom(selectedRoom.id, {
                      floorMaterialId: m.id,
                      floorColor: m.color,
                    })
                  }
                  className={`flex items-center gap-1.5 p-1.5 rounded-xl border text-left transition-all ${
                    selectedRoom.floorMaterialId === m.id
                      ? 'border-sage-500 bg-sage-50'
                      : 'border-cream-300/70 bg-white/70 hover:bg-white'
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-md shrink-0 border border-black/10"
                    style={{ backgroundColor: m.color }}
                  />
                  <span className="truncate text-[11px] font-medium">
                    {t.materialNames[m.id] ?? m.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {selectedRoom.id.startsWith('manual_room_') && (
            <button
              onClick={() => deleteRoom(selectedRoom.id)}
              className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-semibold transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" /> {t.deleteFloor}
            </button>
          )}
        </div>
      )}

      {/* FURNITURE INSPECTOR */}
      {selectedFurniture && selectedCatalog && (
        <div className="space-y-3 text-xs">
          <div className="flex justify-between text-charcoal-600 bg-cream-100 rounded-xl px-2.5 py-1.5">
            <span>
              {selectedCatalog.dimensions[0]}×{selectedCatalog.dimensions[2]} m
            </span>
            <span className="font-semibold text-sage-700">${selectedCatalog.price}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() =>
                updateFurniture(selectedFurniture.id, {
                  rotationY: selectedFurniture.rotationY - Math.PI / 4,
                })
              }
              className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-xl bg-cream-200 hover:bg-cream-300 font-semibold text-charcoal-800"
            >
              <RotateCw className="w-3.5 h-3.5 -scale-x-100" /> -45°
            </button>
            <button
              onClick={() =>
                updateFurniture(selectedFurniture.id, {
                  rotationY: selectedFurniture.rotationY + Math.PI / 4,
                })
              }
              className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-xl bg-cream-200 hover:bg-cream-300 font-semibold text-charcoal-800"
            >
              <RotateCw className="w-3.5 h-3.5" /> +45°
            </button>
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span className="text-charcoal-600">{t.scale}</span>
              <span className="font-semibold">{Math.round(selectedFurniture.scale * 100)}%</span>
            </div>
            <input
              type="range"
              min={0.7}
              max={1.35}
              step={0.05}
              value={selectedFurniture.scale}
              onChange={(e) =>
                updateFurniture(selectedFurniture.id, {
                  scale: parseFloat(e.target.value),
                })
              }
              className="w-full accent-sage-500"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span className="text-charcoal-600">{t.heightOffset}</span>
              <span className="font-semibold">{selectedFurniture.position[1].toFixed(2)} m</span>
            </div>
            <input
              type="range"
              min={0}
              max={1.2}
              step={0.05}
              value={selectedFurniture.position[1]}
              onChange={(e) =>
                updateFurniture(selectedFurniture.id, {
                  position: [
                    selectedFurniture.position[0],
                    parseFloat(e.target.value),
                    selectedFurniture.position[2],
                  ],
                })
              }
              className="w-full accent-sage-500"
            />
          </div>

          {selectedCatalog.isLightSource && (
            <button
              onClick={() =>
                updateFurniture(selectedFurniture.id, {
                  lightOn: selectedFurniture.lightOn === false ? true : false,
                })
              }
              className={`w-full flex items-center justify-center gap-1.5 py-2 rounded-xl font-semibold transition-colors ${
                selectedFurniture.lightOn !== false
                  ? 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                  : 'bg-cream-200 text-charcoal-600'
              }`}
            >
              <Lightbulb className="w-3.5 h-3.5" />
              {selectedFurniture.lightOn !== false ? t.warmGlowOn : t.warmGlowOff}
            </button>
          )}

          <div className="grid grid-cols-2 gap-1.5">
            <button
              onClick={() => duplicateFurniture(selectedFurniture.id)}
              className="flex items-center justify-center gap-1 py-2 rounded-xl bg-sage-100 hover:bg-sage-200 text-sage-700 font-semibold"
            >
              <Copy className="w-3.5 h-3.5" /> {t.copy}
            </button>
            <button
              onClick={() => deleteFurniture(selectedFurniture.id)}
              className="flex items-center justify-center gap-1 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-semibold"
            >
              <Trash2 className="w-3.5 h-3.5" /> {t.delete}
            </button>
          </div>
        </div>
      )}

      {/* EXTERIOR / ROOF CONTROLS */}
      {!selection && activeTool !== 'paint' && (
        <div className="space-y-2.5 text-xs">
          <div>
            <span className="text-charcoal-600 block mb-1.5">{t.roofStyle}</span>
            <div className="grid grid-cols-3 gap-1">
              {(['gabled', 'hip', 'flat'] as RoofStyle[]).map((style) => (
                <button
                  key={style}
                  onClick={() => updateExterior({ roofStyle: style, roofVisible: true })}
                  className={`py-1.5 rounded-xl border font-medium text-[11px] ${
                    project.building.exterior.roofStyle === style
                      ? 'border-sage-500 bg-sage-50 text-sage-700'
                      : 'border-cream-300 bg-white/70 hover:bg-white'
                  }`}
                >
                  {roofLabels[style]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="text-charcoal-600 block mb-1.5">{t.roofColor}</span>
            <div className="flex gap-1.5">
              {['#B86F52', '#5F7167', '#6E7A85', '#8C624A', '#4A4B56'].map((rc) => (
                <button
                  key={rc}
                  onClick={() => updateExterior({ roofColor: rc })}
                  className={`w-7 h-7 rounded-lg border-2 transition-transform hover:scale-105 ${
                    project.building.exterior.roofColor === rc
                      ? 'border-charcoal-800 scale-105'
                      : 'border-white'
                  }`}
                  style={{ backgroundColor: rc }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PAINT TOOL MATERIAL PICKER */}
      {!selection && activeTool === 'paint' && (
        <div className="space-y-2 text-xs">
          <span className="text-charcoal-600 block">{t.brushSurface}</span>
          <div className="grid grid-cols-2 gap-1.5 max-h-36 overflow-y-auto">
            {[...wallMaterials.slice(0, 4), ...floorMaterials.slice(0, 4)].map((m) => (
              <button
                key={m.id}
                onClick={() => {
                  setSelectedMaterialId(m.id);
                  applyQuickColorToSelection(m.color);
                }}
                className={`flex items-center gap-1.5 p-1.5 rounded-xl border text-left ${
                  selectedMaterialId === m.id
                    ? 'border-sage-500 bg-sage-50'
                    : 'border-cream-300/70 bg-white/70'
                }`}
              >
                <span
                  className="w-3.5 h-3.5 rounded shrink-0"
                  style={{ backgroundColor: m.color }}
                />
                <span className="truncate text-[11px]">
                  {t.materialNames[m.id] ?? m.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* COZY COLOR PALETTE SWATCHES */}
      <div className="pt-2 border-t border-cream-300/60">
        <span className="text-[11px] font-semibold text-charcoal-600 block mb-2">
          {t.cozyColorPalette}
        </span>
        <div className="grid grid-cols-6 gap-1.5">
          {COZY_PALETTE.map((hex) => {
            const isPicked =
              (selectedFurniture?.color ??
                selectedWall?.interiorColor ??
                selectedRoom?.floorColor ??
                selectedOpening?.frameColor ??
                selectedColor) === hex;
            return (
              <button
                key={hex}
                onClick={() => applyQuickColorToSelection(hex)}
                title={hex}
                className={`w-7 h-7 rounded-lg border-2 shadow-sm transition-transform hover:scale-110 ${
                  isPicked ? 'border-charcoal-900 scale-110 ring-2 ring-sage-400' : 'border-white'
                }`}
                style={{ backgroundColor: hex }}
              />
            );
          })}
        </div>
      </div>
    </aside>
  );
};
