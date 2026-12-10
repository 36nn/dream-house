import React, { useState } from 'react';
import {
  Check,
  Crosshair,
  FolderOpen,
  Home,
  Redo2,
  RotateCcw,
  Save,
  Settings,
  Trophy,
  Undo2,
} from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { useT } from '../../i18n/translations';

export const TopToolbar: React.FC = () => {
  const project = useGameStore((s) => s.currentProject);
  const saveStatus = useGameStore((s) => s.saveStatus);
  const pastLen = useGameStore((s) => s.past.length);
  const futureLen = useGameStore((s) => s.future.length);
  const selection = useGameStore((s) => s.selection);
  const language = useGameStore((s) => s.settings.language ?? 'ru');

  const setScreen = useGameStore((s) => s.setScreen);
  const setModal = useGameStore((s) => s.setModal);
  const updateSettings = useGameStore((s) => s.updateSettings);
  const saveCurrentProject = useGameStore((s) => s.saveCurrentProject);
  const renameProject = useGameStore((s) => s.renameProject);
  const undo = useGameStore((s) => s.undo);
  const redo = useGameStore((s) => s.redo);
  const resetCamera = useGameStore((s) => s.resetCamera);
  const focusSelected = useGameStore((s) => s.focusSelected);
  const t = useT();

  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState('');

  if (!project) return null;

  const overBudget = project.spent > project.budget;

  const startRename = () => {
    setNameDraft(project.name);
    setEditingName(true);
  };

  const commitRename = () => {
    if (nameDraft.trim()) {
      renameProject(project.id, nameDraft.trim());
    }
    setEditingName(false);
  };

  return (
    <header className="fixed top-3 left-3 right-3 z-30 flex items-center justify-between gap-2 pointer-events-none">
      {/* Left: Menu + Project title + Save status */}
      <div className="glass-panel rounded-2xl px-2.5 py-1.5 shadow-soft flex items-center gap-2 pointer-events-auto">
        <button
          onClick={() => {
            saveCurrentProject();
            setScreen('menu');
          }}
          title={t.backToMenu}
          className="p-2 rounded-xl hover:bg-cream-200/80 text-charcoal-700 transition-colors"
        >
          <Home className="w-4 h-4" />
        </button>

        <div className="h-5 w-px bg-cream-300/70" />

        {editingName ? (
          <input
            autoFocus
            value={nameDraft}
            onChange={(e) => setNameDraft(e.target.value)}
            onBlur={commitRename}
            onKeyDown={(e) => e.key === 'Enter' && commitRename()}
            className="bg-white border border-sage-400 rounded-lg px-2 py-0.5 text-sm font-semibold text-charcoal-800 outline-none w-44"
          />
        ) : (
          <button
            onClick={startRename}
            title={t.clickToRename}
            className="text-sm font-semibold text-charcoal-800 hover:text-sage-600 px-1.5 py-0.5 rounded-lg transition-colors max-w-[180px] truncate"
          >
            {project.name}
          </button>
        )}

        <span
          className={`hidden sm:inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full ${
            saveStatus === 'saved'
              ? 'bg-sage-100 text-sage-700'
              : 'bg-terracotta-300/30 text-terracotta-600'
          }`}
        >
          {saveStatus === 'saved' ? <Check className="w-3 h-3" /> : null}
          {saveStatus === 'saved' ? t.saved : t.saving}
        </span>
      </div>

      {/* Center: Undo / Redo / Camera / Budget */}
      <div className="glass-panel rounded-2xl px-2 py-1.5 shadow-soft flex items-center gap-1 pointer-events-auto">
        <button
          onClick={undo}
          disabled={pastLen === 0}
          title={t.undo}
          className="p-2 rounded-xl hover:bg-cream-200/80 disabled:opacity-35 text-charcoal-700 transition-colors"
        >
          <Undo2 className="w-4 h-4" />
        </button>
        <button
          onClick={redo}
          disabled={futureLen === 0}
          title={t.redo}
          className="p-2 rounded-xl hover:bg-cream-200/80 disabled:opacity-35 text-charcoal-700 transition-colors"
        >
          <Redo2 className="w-4 h-4" />
        </button>

        <div className="h-5 w-px bg-cream-300/70 mx-1" />

        <button
          onClick={resetCamera}
          title={t.resetCamera}
          className="p-2 rounded-xl hover:bg-cream-200/80 text-charcoal-700 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
        <button
          onClick={focusSelected}
          disabled={!selection}
          title={t.focusSelected}
          className="p-2 rounded-xl hover:bg-cream-200/80 disabled:opacity-35 text-charcoal-700 transition-colors"
        >
          <Crosshair className="w-4 h-4" />
        </button>

        <div className="h-5 w-px bg-cream-300/70 mx-1 hidden md:block" />

        {/* Budget readout */}
        <div
          className={`hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-semibold ${
            overBudget
              ? 'bg-red-100 text-red-700'
              : 'bg-cream-100 text-charcoal-700'
          }`}
          title={t.budgetTooltip}
        >
          <span>${project.spent.toLocaleString()}</span>
          <span className="text-charcoal-600/60">/</span>
          <span className="text-sage-700">${project.budget.toLocaleString()}</span>
        </div>
      </div>

      {/* Right: Language toggle, Save, Projects, Challenges, Settings */}
      <div className="glass-panel rounded-2xl px-2 py-1.5 shadow-soft flex items-center gap-1 pointer-events-auto">
        <button
          onClick={() => updateSettings({ language: language === 'ru' ? 'en' : 'ru' })}
          title={t.languageLabel}
          className="px-2 py-1.5 rounded-xl bg-cream-100 hover:bg-cream-200 text-charcoal-700 text-xs font-bold uppercase transition-colors"
        >
          {language}
        </button>

        <button
          onClick={saveCurrentProject}
          title={`${t.save} (Ctrl+S)`}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sage-500 hover:bg-sage-600 text-white text-xs font-semibold transition-colors shadow-sm"
        >
          <Save className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{t.save}</span>
        </button>

        <button
          onClick={() => setModal('projects', true)}
          title={t.myProjects}
          className="p-2 rounded-xl hover:bg-cream-200/80 text-charcoal-700 transition-colors"
        >
          <FolderOpen className="w-4 h-4" />
        </button>

        <button
          onClick={() => setModal('challenges', true)}
          title={t.challenges}
          className="p-2 rounded-xl hover:bg-cream-200/80 text-charcoal-700 transition-colors"
        >
          <Trophy className="w-4 h-4" />
        </button>

        <button
          onClick={() => setModal('settings', true)}
          title={t.settings}
          className="p-2 rounded-xl hover:bg-cream-200/80 text-charcoal-700 transition-colors"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
