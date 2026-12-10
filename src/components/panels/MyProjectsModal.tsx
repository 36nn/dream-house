import React from 'react';
import { Copy, FolderOpen, Plus, Trash2, X } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { useT } from '../../i18n/translations';

export const MyProjectsModal: React.FC = () => {
  const open = useGameStore((s) => s.showProjectsModal);
  const projects = useGameStore((s) => s.projects);
  const setModal = useGameStore((s) => s.setModal);
  const loadProject = useGameStore((s) => s.loadProject);
  const duplicateProject = useGameStore((s) => s.duplicateProject);
  const deleteProject = useGameStore((s) => s.deleteProject);
  const setScreen = useGameStore((s) => s.setScreen);
  const t = useT();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-charcoal-900/45 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="glass-panel bg-cream-50 rounded-3xl max-w-xl w-full p-6 shadow-panel space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FolderOpen className="w-5 h-5 text-sage-600" />
            <h3 className="text-xl font-display font-semibold text-charcoal-900">
              {t.myProjects}
            </h3>
          </div>
          <button
            onClick={() => setModal('projects', false)}
            className="p-1.5 rounded-xl hover:bg-cream-200 text-charcoal-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {projects.length === 0 ? (
          <div className="py-10 text-center space-y-3">
            <p className="text-sm text-charcoal-600">{t.noProjectsYet}</p>
            <button
              onClick={() => {
                setModal('projects', false);
                setScreen('create');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sage-500 hover:bg-sage-600 text-white text-xs font-semibold"
            >
              <Plus className="w-4 h-4" /> {t.newProject}
            </button>
          </div>
        ) : (
          <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
            {projects.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white border border-cream-200 hover:border-sage-300 transition-colors"
              >
                <button
                  onClick={() => loadProject(p.id)}
                  className="flex-1 text-left min-w-0"
                >
                  <p className="text-sm font-semibold text-charcoal-900 truncate">
                    {p.name}
                  </p>
                  <p className="text-[11px] text-charcoal-600">
                    {p.plot.width}×{p.plot.depth}m · {p.building.walls.length}{' '}
                    {t.wallsWord} · {p.building.furniture.length} {t.itemsWord} ·{' '}
                    {t.updatedWord} {new Date(p.updatedAt).toLocaleDateString()}
                  </p>
                </button>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => loadProject(p.id)}
                    className="px-3 py-1.5 rounded-xl bg-sage-500 hover:bg-sage-600 text-white text-xs font-semibold"
                  >
                    {t.open}
                  </button>
                  <button
                    onClick={() => duplicateProject(p.id)}
                    title={t.duplicate}
                    className="p-2 rounded-xl bg-cream-100 hover:bg-cream-200 text-charcoal-700"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => deleteProject(p.id)}
                    title={t.delete}
                    className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
