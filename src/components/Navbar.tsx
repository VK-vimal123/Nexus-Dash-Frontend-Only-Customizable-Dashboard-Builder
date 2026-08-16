import React, { useEffect } from 'react';
import { useDashboardStore } from '@/store/useDashboardStore';
import { Button } from './ui/button';
import { Edit3, Check, Undo2, Redo2, Moon, Sun, Monitor } from 'lucide-react';
import { useStore } from 'zustand';

export default function Navbar() {
  const { isEditing, toggleEditMode, theme, setTheme } = useDashboardStore();
  
  // Connect to zundo store manually if needed, or just rely on global state.
  // We'll mock undo/redo buttons if temporal is active
  const store = useDashboardStore.temporal;
  const canUndo = store.getState().pastStates.length > 0;
  const canRedo = store.getState().futureStates.length > 0;

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");
    
    if (theme === "system") {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      root.classList.add(systemTheme);
    } else {
      root.classList.add(theme);
    }
  }, [theme]);

  const toggleTheme = () => {
    if (theme === 'light') setTheme('dark');
    else if (theme === 'dark') setTheme('system');
    else setTheme('light');
  };

  return (
    <header className="h-16 border-b border-border bg-card flex items-center justify-between px-6 sticky top-0 z-20">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
          <svg className="w-5 h-5 text-primary-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="7" height="7"></rect>
            <rect x="14" y="3" width="7" height="7"></rect>
            <rect x="14" y="14" width="7" height="7"></rect>
            <rect x="3" y="14" width="7" height="7"></rect>
          </svg>
        </div>
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-foreground to-muted-foreground">
          Nexus Dash
        </h1>
      </div>

      <div className="flex items-center gap-3">
        {isEditing && (
          <div className="flex items-center gap-1 mr-4 bg-muted/50 p-1 rounded-md">
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => store.getState().undo()} disabled={!canUndo}>
              <Undo2 className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => store.getState().redo()} disabled={!canRedo}>
              <Redo2 className="w-4 h-4" />
            </Button>
          </div>
        )}

        <Button variant="ghost" size="icon" onClick={toggleTheme} className="rounded-full">
          {theme === 'light' ? <Sun className="w-5 h-5" /> : theme === 'dark' ? <Moon className="w-5 h-5" /> : <Monitor className="w-5 h-5" />}
        </Button>

        <Button
          variant={isEditing ? "default" : "outline"}
          onClick={toggleEditMode}
          className="gap-2 shadow-sm transition-all"
        >
          {isEditing ? (
            <>
              <Check className="w-4 h-4" /> Finish Editing
            </>
          ) : (
            <>
              <Edit3 className="w-4 h-4" /> Edit Dashboard
            </>
          )}
        </Button>
      </div>
    </header>
  );
}
