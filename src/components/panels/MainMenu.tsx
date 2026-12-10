import React from 'react';
import { motion } from 'framer-motion';
import {
  Coins,
  FolderOpen,
  Globe,
  Play,
  Plus,
  Settings,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { MenuDioramaScene } from '../../game/scene/MenuDioramaScene';
import { useGameStore } from '../../store/useGameStore';
import { useT } from '../../i18n/translations';

export const MainMenu: React.FC = () => {
  const projects = useGameStore((s) => s.projects);
  const profile = useGameStore((s) => s.profile);
  const language = useGameStore((s) => s.settings.language ?? 'ru');
  const updateSettings = useGameStore((s) => s.updateSettings);
  const setScreen = useGameStore((s) => s.setScreen);
  const continueLastProject = useGameStore((s) => s.continueLastProject);
  const setModal = useGameStore((s) => s.setModal);
  const t = useT();

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Live interactive 3D cozy diorama background */}
      <div className="absolute inset-0">
        <MenuDioramaScene />
      </div>

      {/* Subtle warm editorial gradient on the left so menu typography stays crisp */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#26332D]/70 via-[#26332D]/25 to-transparent pointer-events-none" />

      {/* Top right: Language Switcher + Coins */}
      <div className="absolute top-6 right-6 z-10 flex items-center gap-2">
        <div className="glass-panel rounded-full p-1 shadow-soft flex items-center gap-1 text-xs font-semibold">
          <Globe className="w-3.5 h-3.5 text-sage-600 ml-2 mr-0.5" />
          <button
            onClick={() => updateSettings({ language: 'ru' })}
            className={`px-2.5 py-1 rounded-full transition-colors ${
              language === 'ru'
                ? 'bg-sage-500 text-white'
                : 'text-charcoal-700 hover:bg-cream-200/80'
            }`}
          >
            RU
          </button>
          <button
            onClick={() => updateSettings({ language: 'en' })}
            className={`px-2.5 py-1 rounded-full transition-colors ${
              language === 'en'
                ? 'bg-sage-500 text-white'
                : 'text-charcoal-700 hover:bg-cream-200/80'
            }`}
          >
            EN
          </button>
        </div>

        <div className="glass-panel rounded-full px-3.5 py-1.5 shadow-soft flex items-center gap-2 text-xs font-semibold text-charcoal-800">
          <Coins className="w-4 h-4 text-terracotta-500" />
          <span>${profile.coins.toLocaleString()}</span>
        </div>
      </div>

      {/* Left-aligned main menu card */}
      <div className="relative z-10 h-full flex items-center px-6 sm:px-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="glass-panel rounded-[28px] p-7 sm:p-9 max-w-md w-full shadow-panel space-y-6"
        >
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sage-100 text-sage-700 text-[11px] font-bold tracking-wide uppercase">
              <Sparkles className="w-3 h-3" />
              {t.badgeStudio}
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-semibold tracking-tight text-charcoal-900">
              DREAM HOUSE
            </h1>
            <p className="text-sm text-charcoal-600 leading-relaxed">
              {t.menuDesc}
            </p>
          </div>

          <div className="space-y-2.5">
            <button
              onClick={() => setScreen('create')}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-sage-500 hover:bg-sage-600 text-white font-semibold text-sm shadow-soft transition-all active:scale-[0.99]"
            >
              <Plus className="w-4 h-4" />
              {t.newProject}
            </button>

            <button
              onClick={continueLastProject}
              className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-2xl bg-white hover:bg-cream-100 text-charcoal-800 border border-cream-300/80 font-semibold text-sm transition-all"
            >
              <Play className="w-4 h-4 text-sage-600" />
              {projects.length > 0 ? t.continueBuilding : t.quickStart}
            </button>

            <div className="grid grid-cols-3 gap-2 pt-1">
              <button
                onClick={() => setModal('projects', true)}
                className="flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-2xl bg-cream-100/90 hover:bg-cream-200/80 text-charcoal-700 text-xs font-semibold transition-colors"
              >
                <FolderOpen className="w-4 h-4 text-sage-600" />
                <span>{t.myProjects}</span>
              </button>

              <button
                onClick={() => setModal('challenges', true)}
                className="flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-2xl bg-cream-100/90 hover:bg-cream-200/80 text-charcoal-700 text-xs font-semibold transition-colors"
              >
                <Trophy className="w-4 h-4 text-terracotta-500" />
                <span>{t.challenges}</span>
              </button>

              <button
                onClick={() => setModal('settings', true)}
                className="flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-2xl bg-cream-100/90 hover:bg-cream-200/80 text-charcoal-700 text-xs font-semibold transition-colors"
              >
                <Settings className="w-4 h-4 text-charcoal-600" />
                <span>{t.settings}</span>
              </button>
            </div>
          </div>

          <div className="pt-2 border-t border-cream-300/60 flex items-center justify-between text-[11px] text-charcoal-600">
            <span>{t.savedCount(projects.length)}</span>
            <span>{t.clearedCount(profile.completedChallenges.length)}</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
