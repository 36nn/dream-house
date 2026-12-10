import React from 'react';
import { CheckCircle2, Circle, Sparkles, Trophy, X } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { DESIGN_CHALLENGES } from '../../game/building/challenges';
import { useT } from '../../i18n/translations';

export const ChallengeOverlay: React.FC = () => {
  const project = useGameStore((s) => s.currentProject);
  const lastEvaluation = useGameStore((s) => s.lastEvaluation);
  const evaluateCurrentChallenge = useGameStore((s) => s.evaluateCurrentChallenge);
  const clearEvaluation = useGameStore((s) => s.clearEvaluation);
  const t = useT();

  if (!project || !project.challengeId) return null;
  const challenge = DESIGN_CHALLENGES.find((c) => c.id === project.challengeId);
  if (!challenge) return null;

  const localized = t.challengeCopy[challenge.id];

  return (
    <>
      <div className="fixed top-16 left-1/2 -translate-x-1/2 z-20">
        <div className="glass-panel rounded-full px-3.5 py-1.5 shadow-soft flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5 font-semibold text-charcoal-800">
            <Trophy className="w-3.5 h-3.5 text-terracotta-500" />
            <span>{localized?.title ?? challenge.title}</span>
          </div>
          <button
            onClick={evaluateCurrentChallenge}
            className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-sage-500 hover:bg-sage-600 text-white font-semibold transition-colors"
          >
            <Sparkles className="w-3 h-3" /> {t.evaluateDesign}
          </button>
        </div>
      </div>

      {lastEvaluation && (
        <div className="fixed inset-0 z-50 bg-charcoal-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel bg-cream-50 rounded-3xl max-w-md w-full p-6 shadow-panel space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-sage-600">
                  {t.designReview}
                </p>
                <h3 className="text-xl font-display font-semibold text-charcoal-900">
                  {localized?.title ?? challenge.title}
                </h3>
              </div>
              <button
                onClick={clearEvaluation}
                className="p-1.5 rounded-xl hover:bg-cream-200 text-charcoal-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-white border border-cream-200">
              <div>
                <p className="text-xs text-charcoal-600">{t.overallScore}</p>
                <p className="text-3xl font-display font-semibold text-charcoal-900">
                  {lastEvaluation.totalScore}
                  <span className="text-sm text-charcoal-600 font-sans"> / 100</span>
                </p>
              </div>
              <span
                className={`px-3 py-1.5 rounded-full text-xs font-bold ${
                  lastEvaluation.passed
                    ? 'bg-sage-100 text-sage-700'
                    : 'bg-terracotta-300/30 text-terracotta-600'
                }`}
              >
                {lastEvaluation.passed
                  ? t.passedReward(challenge.reward)
                  : t.keepRefining}
              </span>
            </div>

            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {lastEvaluation.breakdown.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/80 border border-cream-200/80 text-xs"
                >
                  {item.passed ? (
                    <CheckCircle2 className="w-4 h-4 text-sage-500 shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-4 h-4 text-terracotta-400 shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <span className="font-semibold text-charcoal-800">
                        {item.label}
                      </span>
                      <span className="font-bold text-charcoal-700 shrink-0">
                        {item.score}/{item.maxScore}
                      </span>
                    </div>
                    <p className="text-charcoal-600 text-[11px] mt-0.5">{item.reason}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={clearEvaluation}
              className="w-full py-2.5 rounded-xl bg-sage-500 hover:bg-sage-600 text-white font-semibold text-sm transition-colors"
            >
              {t.continueBuildingBtn}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
