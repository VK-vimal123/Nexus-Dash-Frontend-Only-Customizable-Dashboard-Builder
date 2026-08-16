import { create } from 'zustand';
import { temporal } from 'zundo';
import { persist } from 'zustand/middleware';
import { Layout, LayoutItem, ResponsiveLayouts } from 'react-grid-layout';

export type WidgetType = 'line-chart' | 'bar-chart' | 'kpi-card' | 'data-table' | 'text-note';

export interface WidgetConfig {
  id: string;
  type: WidgetType;
  title: string;
  refreshInterval?: number; // in seconds
  dataSourceUrl?: string;
  // Specific settings for widgets
  settings?: Record<string, any>;
}

export interface DashboardState {
  widgets: Record<string, WidgetConfig>;
  layouts: {
    lg: LayoutItem[];
    md: LayoutItem[];
    sm: LayoutItem[];
    xs: LayoutItem[];
    xxs: LayoutItem[];
  };
  theme: 'light' | 'dark' | 'system';
  isEditing: boolean;
  
  // Actions
  addWidget: (widget: Omit<WidgetConfig, 'id'>, layoutInfo?: Partial<LayoutItem>) => void;
  removeWidget: (id: string) => void;
  updateWidgetConfig: (id: string, config: Partial<WidgetConfig>) => void;
  updateLayouts: (newLayouts: ResponsiveLayouts) => void;
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  toggleEditMode: () => void;
}

const generateId = () => Math.random().toString(36).substring(2, 9);

export const useDashboardStore = create<DashboardState>()(
  persist(
    temporal(
      (set) => ({
        widgets: {
          'demo-kpi': {
            id: 'demo-kpi',
            type: 'kpi-card',
            title: 'Total Revenue',
            settings: { value: '$124,563.00', trend: '+14%' }
          },
          'demo-chart': {
            id: 'demo-chart',
            type: 'line-chart',
            title: 'Monthly Traffic',
            settings: {}
          }
        },
        layouts: {
          lg: [
            { i: 'demo-kpi', x: 0, y: 0, w: 3, h: 2 },
            { i: 'demo-chart', x: 3, y: 0, w: 6, h: 4 }
          ],
          md: [],
          sm: [],
          xs: [],
          xxs: []
        },
        theme: 'system',
        isEditing: false,

        addWidget: (widget, layoutInfo) => set((state) => {
          const id = generateId();
          const newWidget = { ...widget, id };
          
          // default layout
          const newLayoutItem = {
            i: id,
            x: 0,
            y: Infinity, // puts it at the bottom
            w: 3,
            h: 3,
            ...layoutInfo,
          };

          return {
            widgets: { ...state.widgets, [id]: newWidget },
            layouts: {
              ...state.layouts,
              lg: [...(state.layouts.lg || []), newLayoutItem],
            }
          };
        }),

        removeWidget: (id) => set((state) => {
          const newWidgets = { ...state.widgets };
          delete newWidgets[id];
          
          return {
            widgets: newWidgets,
            layouts: {
              lg: state.layouts.lg.filter(l => l.i !== id),
              md: state.layouts.md.filter(l => l.i !== id),
              sm: state.layouts.sm.filter(l => l.i !== id),
              xs: state.layouts.xs.filter(l => l.i !== id),
              xxs: state.layouts.xxs.filter(l => l.i !== id),
            }
          };
        }),

        updateWidgetConfig: (id, config) => set((state) => ({
          widgets: {
            ...state.widgets,
            [id]: { ...state.widgets[id], ...config }
          }
        })),

        updateLayouts: (newLayouts: ResponsiveLayouts) => set((state) => ({
          layouts: { ...state.layouts, ...newLayouts } as DashboardState['layouts']
        })),

        setTheme: (theme) => set({ theme }),
        
        toggleEditMode: () => set((state) => ({ isEditing: !state.isEditing })),
      }),
      { limit: 20 } // zundo options
    ),
    {
      name: 'dashboard-storage',
      partialize: (state) => ({ widgets: state.widgets, layouts: state.layouts, theme: state.theme }), // persist only these
    }
  )
);
