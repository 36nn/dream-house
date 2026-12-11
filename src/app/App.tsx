import React, { useEffect } from 'react';
import { useGameStore } from '../store/useGameStore';
import { MainMenu } from '../components/panels/MainMenu';
import { ProjectCreator } from '../components/panels/ProjectCreator';
import { MyProjectsModal } from '../components/panels/MyProjectsModal';
import { ChallengesModal } from '../components/panels/ChallengesModal';
import { SettingsModal } from '../components/panels/SettingsModal';
import { DreamHouseScene } from '../game/scene/DreamHouseScene';
import { TopToolbar } from '../components/editor/TopToolbar';
import { LeftToolDock } from '../components/editor/LeftToolDock';
import { RightPropertiesPanel } from '../components/editor/RightPropertiesPanel';
import { BottomCatalogDrawer } from '../components/editor/BottomCatalogDrawer';
import { BottomAtmosphereBar } from '../components/editor/BottomAtmosphereBar';
import { ActiveModeBanner } from '../components/editor/ActiveModeBanner';
import { ChallengeOverlay } from '../components/editor/ChallengeOverlay';
import { Toast } from '../components/ui/Toast';
import { ErrorBoundary } from '../components/ui/ErrorBoundary';
import { EditorTool } from '../types/game';

export const App: React.FC = () => {
  const screen = useGameStore((s) => s.screen);

  // Global editor keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      const state = useGameStore.getState();
      if (state.screen !== 'editor') return;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) state.redo();
        else state.undo();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        state.redo();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        state.saveCurrentProject();
        return;
      }

      if (e.key === 'Escape') {
        if (state.wallDrawStart) {
          state.setWallDrawStart(null);
        } else if (state.activeTool !== 'select') {
          state.setActiveTool('select');
        } else {
          state.setSelection(null);
        }
        return;
      }

      if (e.key.toLowerCase() === 'r') {
        if (state.activeTool === 'furniture') {
          state.rotatePlacingPreview(Math.PI / 4);
        } else if (state.selection?.kind === 'furniture') {
          const f = state.currentProject?.building.furniture.find(
            (x) => x.id === state.selection?.id
          );
          if (f) {
            state.updateFurniture(f.id, { rotationY: f.rotationY + Math.PI / 4 });
          }
        }
        return;
      }

      if (e.key === 'Delete' || e.key === 'Backspace') {
        const sel = state.selection;
        if (!sel) return;
        e.preventDefault();
        if (sel.kind === 'wall') state.deleteWall(sel.id);
        if (sel.kind === 'opening') state.deleteOpening(sel.wallId, sel.id);
        if (sel.kind === 'furniture') state.deleteFurniture(sel.id);
        return;
      }

      const toolKeys: Record<string, EditorTool> = {
        '1': 'select',
        '2': 'wall',
        '3': 'door',
        '4': 'window',
        '5': 'furniture',
        '6': 'paint',
        '7': 'erase',
        '8': 'floor',
      };
      if (toolKeys[e.key]) {
        state.setActiveTool(toolKeys[e.key]);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="w-screen h-screen overflow-hidden relative select-none">
      {screen === 'menu' && <MainMenu />}
      {screen === 'create' && <ProjectCreator />}
      {screen === 'editor' && (
        <ErrorBoundary>
          <div className="w-full h-full relative">
            <DreamHouseScene />
            <TopToolbar />
            <LeftToolDock />
            <RightPropertiesPanel />
            <BottomCatalogDrawer />
            <BottomAtmosphereBar />
            <ActiveModeBanner />
            <ChallengeOverlay />
          </div>
        </ErrorBoundary>
      )}

      <MyProjectsModal />
      <ChallengesModal />
      <SettingsModal />
      <Toast />
    </div>
  );
};

export default App;
