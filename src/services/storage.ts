import { GraphicsSettings, ProjectData } from '../types/game';

const PROJECTS_KEY = 'dream_house_projects_v1';
const LAST_PROJECT_KEY = 'dream_house_last_project_id_v1';
const SETTINGS_KEY = 'dream_house_settings_v1';
const PROFILE_KEY = 'dream_house_profile_v1';

export interface PlayerProfile {
  coins: number;
  completedChallenges: string[];
}

export const DEFAULT_SETTINGS: GraphicsSettings = {
  language: 'ru',
  shadows: true,
  quality: 'high',
  showGrid: true,
  snapToGrid: true,
  gridSize: 0.5,
  soundEnabled: true,
};

export const DEFAULT_PROFILE: PlayerProfile = {
  coins: 2500,
  completedChallenges: [],
};

/**
 * Local storage persistence adapter.
 * Structured as an async-friendly repository so it can later be swapped
 * for a FastAPI + PostgreSQL REST client without touching editor logic.
 */
function safeSetItem(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota or private-mode SecurityError so editor never crashes
  }
}

export const storageService = {
  listProjects(): ProjectData[] {
    try {
      const raw = localStorage.getItem(PROJECTS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  saveProject(project: ProjectData): void {
    const projects = this.listProjects();
    const updated: ProjectData = {
      ...project,
      updatedAt: new Date().toISOString(),
    };
    const idx = projects.findIndex((p) => p.id === updated.id);
    if (idx >= 0) {
      projects[idx] = updated;
    } else {
      projects.unshift(updated);
    }
    safeSetItem(PROJECTS_KEY, JSON.stringify(projects));
    safeSetItem(LAST_PROJECT_KEY, updated.id);
  },

  deleteProject(id: string): void {
    const projects = this.listProjects().filter((p) => p.id !== id);
    safeSetItem(PROJECTS_KEY, JSON.stringify(projects));
    try {
      if (localStorage.getItem(LAST_PROJECT_KEY) === id) {
        localStorage.removeItem(LAST_PROJECT_KEY);
      }
    } catch {
      // Ignore
    }
  },

  duplicateProject(id: string): ProjectData | null {
    const projects = this.listProjects();
    const source = projects.find((p) => p.id === id);
    if (!source) return null;
    const now = new Date().toISOString();
    const copy: ProjectData = {
      ...JSON.parse(JSON.stringify(source)),
      id: `proj_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      name: `${source.name} (Copy)`,
      createdAt: now,
      updatedAt: now,
    };
    this.saveProject(copy);
    return copy;
  },

  renameProject(id: string, newName: string): void {
    const projects = this.listProjects();
    const target = projects.find((p) => p.id === id);
    if (!target) return;
    target.name = newName.trim() || target.name;
    target.updatedAt = new Date().toISOString();
    safeSetItem(PROJECTS_KEY, JSON.stringify(projects));
  },

  getLastProjectId(): string | null {
    return localStorage.getItem(LAST_PROJECT_KEY);
  },

  loadSettings(): GraphicsSettings {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (!raw) return DEFAULT_SETTINGS;
      return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
    } catch {
      return DEFAULT_SETTINGS;
    }
  },

  saveSettings(settings: GraphicsSettings): void {
    safeSetItem(SETTINGS_KEY, JSON.stringify(settings));
  },

  loadProfile(): PlayerProfile {
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      if (!raw) return DEFAULT_PROFILE;
      return { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
    } catch {
      return DEFAULT_PROFILE;
    }
  },

  saveProfile(profile: PlayerProfile): void {
    safeSetItem(PROFILE_KEY, JSON.stringify(profile));
  },
};
