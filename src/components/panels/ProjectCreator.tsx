import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { LightingMood, PlotSizeKey, PlotType } from '../../types/game';
import { useT } from '../../i18n/translations';

export const ProjectCreator: React.FC = () => {
  const setScreen = useGameStore((s) => s.setScreen);
  const createNewProject = useGameStore((s) => s.createNewProject);
  const t = useT();

  const [name, setName] = useState(t.defaultProjectName);
  const [sizeKey, setSizeKey] = useState<PlotSizeKey>('cozy');
  const [plotType, setPlotType] = useState<PlotType>('meadow');
  const [environment, setEnvironment] = useState<LightingMood>('sunset');
  const [budget, setBudget] = useState(25000);
  const [withStarterRoom, setWithStarterRoom] = useState(false);

  const PLOT_SIZES: { id: PlotSizeKey; label: string; dims: string }[] = [
    { id: 'cozy', label: t.plotCozy, dims: '12 × 12 m' },
    { id: 'standard', label: t.plotStandard, dims: '18 × 16 m' },
    { id: 'estate', label: t.plotEstate, dims: '24 × 22 m' },
  ];

  const PLOT_TYPES: { id: PlotType; label: string; swatch: string }[] = [
    { id: 'meadow', label: t.plotMeadow, swatch: '#8EB0A5' },
    { id: 'desert', label: t.plotDesert, swatch: '#CFAF8B' },
    { id: 'coastal', label: t.plotCoastal, swatch: '#9EBEC7' },
    { id: 'forest', label: t.plotForest, swatch: '#7D9E8B' },
  ];

  const ENVIRONMENTS: { id: LightingMood; label: string }[] = [
    { id: 'sunset', label: t.envSunset },
    { id: 'day', label: t.envDay },
    { id: 'night', label: t.envNight },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createNewProject({
      name,
      sizeKey,
      plotType,
      environment,
      budget,
      withStarterRoom,
    });
  };

  return (
    <div className="w-full h-full bg-cream-100 flex items-center justify-center p-4 overflow-y-auto">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel bg-cream-50 rounded-[28px] p-6 sm:p-8 max-w-2xl w-full shadow-panel space-y-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-sage-600">
              {t.newArchProject}
            </p>
            <h2 className="text-2xl sm:text-3xl font-display font-semibold text-charcoal-900">
              {t.choosePlot}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setScreen('menu')}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cream-200/80 hover:bg-cream-300/80 text-xs font-semibold text-charcoal-700"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> {t.back}
          </button>
        </div>

        {/* Project Name & Budget */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-charcoal-700 block mb-1.5">
              {t.projectName}
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.projectNamePlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-cream-300 text-sm font-medium text-charcoal-800 outline-none focus:border-sage-500"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-charcoal-700 block mb-1.5">
              {t.buildingBudget}:{' '}
              <span className="text-sage-700">${budget.toLocaleString()}</span>
            </label>
            <input
              type="range"
              min={5000}
              max={100000}
              step={2500}
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full accent-sage-500 mt-2"
            />
          </div>
        </div>

        {/* Plot Size */}
        <div>
          <label className="text-xs font-semibold text-charcoal-700 block mb-2">
            {t.plotSize}
          </label>
          <div className="grid grid-cols-3 gap-2.5">
            {PLOT_SIZES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSizeKey(s.id)}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  sizeKey === s.id
                    ? 'border-sage-500 bg-sage-50 ring-2 ring-sage-300/50'
                    : 'border-cream-300 bg-white/80 hover:bg-white'
                }`}
              >
                <p className="text-sm font-semibold text-charcoal-800">{s.label}</p>
                <p className="text-xs text-charcoal-600">{s.dims}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Plot Type */}
        <div>
          <label className="text-xs font-semibold text-charcoal-700 block mb-2">
            {t.landscapePalette}
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {PLOT_TYPES.map((pt) => (
              <button
                key={pt.id}
                type="button"
                onClick={() => setPlotType(pt.id)}
                className={`flex items-center gap-2 p-2.5 rounded-2xl border text-left transition-all ${
                  plotType === pt.id
                    ? 'border-sage-500 bg-sage-50 ring-2 ring-sage-300/50'
                    : 'border-cream-300 bg-white/80 hover:bg-white'
                }`}
              >
                <span
                  className="w-6 h-6 rounded-lg shrink-0 border border-black/10"
                  style={{ backgroundColor: pt.swatch }}
                />
                <span className="text-xs font-semibold text-charcoal-800">
                  {pt.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Lighting Mood & Starter Toggle */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-charcoal-700 block mb-2">
              {t.initialAtmosphere}
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {ENVIRONMENTS.map((env) => (
                <button
                  key={env.id}
                  type="button"
                  onClick={() => setEnvironment(env.id)}
                  className={`py-2 px-2 rounded-xl border text-xs font-semibold transition-all ${
                    environment === env.id
                      ? 'border-sage-500 bg-sage-50 text-sage-700'
                      : 'border-cream-300 bg-white/80 text-charcoal-700'
                  }`}
                >
                  {env.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-charcoal-700 block mb-2">
              {t.startingBlueprint}
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setWithStarterRoom(false)}
                className={`py-2 px-2.5 rounded-xl border text-xs font-semibold transition-all ${
                  !withStarterRoom
                    ? 'border-sage-500 bg-sage-50 text-sage-700'
                    : 'border-cream-300 bg-white/80 text-charcoal-700'
                }`}
              >
                {t.emptyPlot}
              </button>
              <button
                type="button"
                onClick={() => setWithStarterRoom(true)}
                className={`flex items-center justify-center gap-1 py-2 px-2.5 rounded-xl border text-xs font-semibold transition-all ${
                  withStarterRoom
                    ? 'border-sage-500 bg-sage-50 text-sage-700'
                    : 'border-cream-300 bg-white/80 text-charcoal-700'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" /> {t.cozyShowcase}
              </button>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-sage-500 hover:bg-sage-600 text-white font-semibold text-sm shadow-soft transition-colors"
        >
          {t.enterStudio}
          <ArrowRight className="w-4 h-4" />
        </button>
      </motion.form>
    </div>
  );
};
