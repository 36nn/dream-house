import React from 'react';
import { Settings, X } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { useT } from '../../i18n/translations';

export const SettingsModal: React.FC = () => {
  const open = useGameStore((s) => s.showSettingsModal);
  const settings = useGameStore((s) => s.settings);
  const setModal = useGameStore((s) => s.setModal);
  const updateSettings = useGameStore((s) => s.updateSettings);
  const t = useT();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-charcoal-900/45 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="glass-panel bg-cream-50 rounded-3xl max-w-md w-full p-6 shadow-panel space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-sage-600" />
            <h3 className="text-xl font-display font-semibold text-charcoal-900">
              {t.studioSettings}
            </h3>
          </div>
          <button
            onClick={() => setModal('settings', false)}
            className="p-1.5 rounded-xl hover:bg-cream-200 text-charcoal-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3 text-sm">
          {/* Language switcher */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-white border border-cream-200">
            <span className="font-medium text-charcoal-800">{t.languageLabel}</span>
            <div className="flex gap-1">
              {(['ru', 'en'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => updateSettings({ language: lang })}
                  className={`px-3 py-1 rounded-xl text-xs font-semibold uppercase ${
                    (settings.language ?? 'ru') === lang
                      ? 'bg-sage-500 text-white'
                      : 'bg-cream-100 text-charcoal-700'
                  }`}
                >
                  {lang === 'ru' ? 'Русский' : 'English'}
                </button>
              ))}
            </div>
          </div>

          <label className="flex items-center justify-between p-3 rounded-2xl bg-white border border-cream-200 cursor-pointer">
            <span className="font-medium text-charcoal-800">{t.softShadows}</span>
            <input
              type="checkbox"
              checked={settings.shadows}
              onChange={(e) => updateSettings({ shadows: e.target.checked })}
              className="w-4 h-4 accent-sage-500"
            />
          </label>

          <div className="flex items-center justify-between p-3 rounded-2xl bg-white border border-cream-200">
            <span className="font-medium text-charcoal-800">{t.shadowQuality}</span>
            <div className="flex gap-1">
              {(['medium', 'high'] as const).map((q) => (
                <button
                  key={q}
                  onClick={() => updateSettings({ quality: q })}
                  className={`px-3 py-1 rounded-xl text-xs font-semibold ${
                    settings.quality === q
                      ? 'bg-sage-500 text-white'
                      : 'bg-cream-100 text-charcoal-700'
                  }`}
                >
                  {q === 'medium' ? t.qualityMedium : t.qualityHigh}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between p-3 rounded-2xl bg-white border border-cream-200">
            <span className="font-medium text-charcoal-800">{t.gridSnapStep}</span>
            <div className="flex gap-1">
              {[0.25, 0.5, 1].map((g) => (
                <button
                  key={g}
                  onClick={() => updateSettings({ gridSize: g })}
                  className={`px-2.5 py-1 rounded-xl text-xs font-semibold ${
                    settings.gridSize === g
                      ? 'bg-sage-500 text-white'
                      : 'bg-cream-100 text-charcoal-700'
                  }`}
                >
                  {g}m
                </button>
              ))}
            </div>
          </div>

          <label className="flex items-center justify-between p-3 rounded-2xl bg-white border border-cream-200 cursor-pointer">
            <span className="font-medium text-charcoal-800">{t.showGrid}</span>
            <input
              type="checkbox"
              checked={settings.showGrid}
              onChange={(e) => updateSettings({ showGrid: e.target.checked })}
              className="w-4 h-4 accent-sage-500"
            />
          </label>

          <label className="flex items-center justify-between p-3 rounded-2xl bg-white border border-cream-200 cursor-pointer">
            <span className="font-medium text-charcoal-800">{t.snapToGrid}</span>
            <input
              type="checkbox"
              checked={settings.snapToGrid}
              onChange={(e) => updateSettings({ snapToGrid: e.target.checked })}
              className="w-4 h-4 accent-sage-500"
            />
          </label>
        </div>

        <button
          onClick={() => setModal('settings', false)}
          className="w-full py-2.5 rounded-xl bg-sage-500 hover:bg-sage-600 text-white font-semibold text-sm"
        >
          {t.done}
        </button>
      </div>
    </div>
  );
};
