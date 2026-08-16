import { lazy, ComponentType } from 'react';
import { WidgetType } from '@/store/useDashboardStore';

export interface WidgetComponentProps {
  id: string;
  title: string;
  settings: Record<string, any>;
  isEditing: boolean;
}

export const widgetRegistry: Record<WidgetType, {
  component: ComponentType<WidgetComponentProps>;
  defaultSettings: Record<string, any>;
  icon: string;
  label: string;
}> = {
  'line-chart': {
    component: lazy(() => import('./LineChartWidget')),
    defaultSettings: {},
    icon: 'LineChart',
    label: 'Line Chart',
  },
  'bar-chart': {
    component: lazy(() => import('./BarChartWidget')),
    defaultSettings: {},
    icon: 'BarChart',
    label: 'Bar Chart',
  },
  'kpi-card': {
    component: lazy(() => import('./KPICardWidget')),
    defaultSettings: { value: '0', trend: '+0%' },
    icon: 'Hash',
    label: 'KPI Card',
  },
  'data-table': {
    component: lazy(() => import('./DataTableWidget')),
    defaultSettings: {},
    icon: 'Table',
    label: 'Data Table',
  },
  'text-note': {
    component: lazy(() => import('./TextNoteWidget')),
    defaultSettings: { text: 'Enter your note here...' },
    icon: 'Type',
    label: 'Text Note',
  }
};
