import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { FURNITURE_CATALOG, FURNITURE_CATEGORIES } from '../../game/assets/catalog';
import { useT } from '../../i18n/translations';

export const BottomCatalogDrawer: React.FC = () => {
  const activeTool = useGameStore((s) => s.activeTool);
  const activeCategory = useGameStore((s) => s.activeCategory);
  const selectedCatalogId = useGameStore((s) => s.selectedCatalogId);
  const setActiveCategory = useGameStore((s) => s.setActiveCategory);
  const selectCatalogItem = useGameStore((s) => s.selectCatalogItem);
  const setActiveTool = useGameStore((s) => s.setActiveTool);
  const t = useT();

  const [query, setQuery] = useState('');

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return FURNITURE_CATALOG.filter((i) => i.category === activeCategory);
    }
    return FURNITURE_CATALOG.filter((i) => {
      const ruName = (t.furnitureNames[i.id] ?? '').toLowerCase();
      return ruName.includes(q) || i.name.toLowerCase().includes(q);
    });
  }, [activeCategory, query, t.furnitureNames]);

  return (
    <AnimatePresence>
      {activeTool === 'furniture' && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed bottom-3 left-3 right-3 z-20 flex justify-center pointer-events-none"
        >
          <div className="glass-panel rounded-2xl p-2.5 shadow-panel w-full max-w-5xl pointer-events-auto">
            <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-cream-300/60">
              <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
                {FURNITURE_CATEGORIES.map((cat) => {
                  const count = FURNITURE_CATALOG.filter((i) => i.category === cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setQuery('');
                        setActiveCategory(cat.id);
                      }}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                        !query && activeCategory === cat.id
                          ? 'bg-sage-500 text-white shadow-sm'
                          : 'text-charcoal-700 hover:bg-cream-200/80'
                      }`}
                    >
                      <span>{cat.emoji}</span>
                      <span>{t.categories[cat.id] ?? cat.label}</span>
                      <span className="opacity-65 text-[10px]">({count})</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <div className="relative hidden sm:block">
                  <Search className="w-3.5 h-3.5 text-charcoal-600/70 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="pl-7 pr-2.5 py-1 rounded-xl bg-white/90 border border-cream-300 text-xs text-charcoal-800 outline-none focus:border-sage-500 w-36"
                  />
                </div>
                <button
                  onClick={() => setActiveTool('select')}
                  className="p-1.5 rounded-xl hover:bg-cream-200 text-charcoal-600 shrink-0"
                  title={t.closeCatalog}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 min-h-[76px]">
              {items.length === 0 ? (
                <div className="w-full text-center text-xs text-charcoal-600 py-5">
                  {t.noItemsFound}
                </div>
              ) : (
                items.map((item) => {
                  const isSelected = selectedCatalogId === item.id;
                  const displayName = t.furnitureNames[item.id] ?? item.name;
                  return (
                    <button
                      key={item.id}
                      onClick={() => selectCatalogItem(item.id)}
                      className={`shrink-0 w-36 p-2 rounded-xl border text-left transition-all ${
                        isSelected
                          ? 'border-sage-500 bg-sage-50 ring-2 ring-sage-300/60'
                          : 'border-cream-300/70 bg-white/80 hover:bg-white hover:border-sage-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center -space-x-1.5">
                          <span
                            className="w-6 h-6 rounded-lg border-2 border-white shadow-sm"
                            style={{ backgroundColor: item.defaultColor }}
                          />
                          <span
                            className="w-4 h-4 rounded-md border border-white shadow-sm"
                            style={{ backgroundColor: item.accentColor }}
                          />
                        </div>
                        <span className="text-[11px] font-bold text-sage-700">
                          ${item.price}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-charcoal-800 truncate">
                        {displayName}
                      </p>
                      <p className="text-[10px] text-charcoal-600">
                        {item.dimensions[0]}×{item.dimensions[2]} m
                        {item.isLightSource ? ` · ${t.glowTag}` : ''}
                      </p>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
