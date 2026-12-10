import React from 'react';
import { CheckCircle2, Trophy, X } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { DESIGN_CHALLENGES } from '../../game/building/challenges';
import { useT } from '../../i18n/translations';

export const ChallengesModal: React.FC = () => {
  const open = useGameStore((s) => s.showChallengesModal);
  const completed = useGameStore((s) => s.profile.completedChallenges);
  const setModal = useGameStore((s) => s.setModal);
  const startChallenge = useGameStore((s) => s.startChallenge);
  const t = useT();

  if (!open) return null;

  const diffLabel = (d: 'Easy' | 'Medium' | 'Hard') =>
    d === 'Easy'
      ? t.difficultyEasy
      : d === 'Medium'
      ? t.difficultyMedium
      : t.difficultyHard;

  return (
    <div className="fixed inset-0 z-50 bg-charcoal-900/45 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="glass-panel bg-cream-50 rounded-3xl max-w-2xl w-full p-6 shadow-panel space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-terracotta-500" />
            <h3 className="text-xl font-display font-semibold text-charcoal-900">
              {t.challenges}
            </h3>
          </div>
          <button
            onClick={() => setModal('challenges', false)}
            className="p-1.5 rounded-xl hover:bg-cream-200 text-charcoal-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3 max-h-[65vh] overflow-y-auto pr-1">
          {DESIGN_CHALLENGES.map((ch) => {
            const isDone = completed.includes(ch.id);
            const localized = t.challengeCopy[ch.id];
            return (
              <div
                key={ch.id}
                className="p-4 rounded-2xl bg-white border border-cream-200 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-base font-semibold text-charcoal-900">
                        {localized?.title ?? ch.title}
                      </h4>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cream-200 text-charcoal-700">
                        {diffLabel(ch.difficulty)}
                      </span>
                      {isDone && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-sage-100 text-sage-700">
                          <CheckCircle2 className="w-3 h-3" /> {t.cleared}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-charcoal-600 mt-1">
                      {localized?.description ?? ch.description}
                    </p>
                  </div>
                  <button
                    onClick={() => startChallenge(ch.id)}
                    className="shrink-0 px-3.5 py-2 rounded-xl bg-sage-500 hover:bg-sage-600 text-white text-xs font-semibold transition-colors"
                  >
                    {t.start}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-[11px] text-charcoal-600 pt-1">
                  <span className="px-2 py-0.5 rounded-lg bg-cream-100 font-medium">
                    {t.budgetWord}: ${ch.budget.toLocaleString()}
                  </span>
                  <span className="px-2 py-0.5 rounded-lg bg-terracotta-300/25 text-terracotta-600 font-semibold">
                    {t.rewardWord}: +${ch.reward.toLocaleString()}
                  </span>
                  <span className="px-2 py-0.5 rounded-lg bg-cream-100">
                    {ch.requirements.length} {t.goalsWord}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
