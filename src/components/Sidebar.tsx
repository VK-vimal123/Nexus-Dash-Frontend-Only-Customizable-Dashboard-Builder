import React from 'react';
import { useDashboardStore, WidgetType } from '@/store/useDashboardStore';
import { widgetRegistry } from '@/widgets/WidgetRegistry';
import { Button } from './ui/button';
import { Plus, LayoutDashboard, Settings } from 'lucide-react';
import * as Icons from 'lucide-react';

export default function Sidebar() {
  const { isEditing, addWidget } = useDashboardStore();

  if (!isEditing) return null;

  const handleAddWidget = (type: WidgetType) => {
    const registryEntry = widgetRegistry[type];
    addWidget({
      type,
      title: registryEntry.label,
      settings: registryEntry.defaultSettings,
    });
  };

  return (
    <div className="w-64 border-l border-border bg-card flex flex-col h-[calc(100vh-4rem)] p-4 overflow-y-auto shrink-0 z-10 shadow-xl">
      <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
        <LayoutDashboard className="w-5 h-5 text-primary" />
        Add Widgets
      </h3>
      
      <div className="flex flex-col gap-3">
        {(Object.entries(widgetRegistry) as [WidgetType, any][]).map(([type, config]) => {
          const Icon = (Icons as any)[config.icon] || Icons.Box;
          return (
            <div key={type} className="flex flex-col gap-2 p-3 border border-border rounded-lg bg-background hover:border-primary/50 transition-colors group cursor-pointer" onClick={() => handleAddWidget(type)}>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-md text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="font-medium text-sm">{config.label}</span>
              </div>
              <Button variant="outline" size="sm" className="w-full mt-2 h-8">
                <Plus className="w-3 h-3 mr-1" /> Add
              </Button>
            </div>
          );
        })}
      </div>
      
      <div className="mt-auto pt-6">
        <h3 className="font-semibold text-sm mb-3 flex items-center gap-2 text-muted-foreground">
          <Settings className="w-4 h-4" />
          Dashboard Settings
        </h3>
        <Button variant="secondary" className="w-full justify-start text-sm h-9">
          Import Configuration
        </Button>
        <Button variant="secondary" className="w-full justify-start text-sm h-9 mt-2">
          Export as JSON
        </Button>
      </div>
    </div>
  );
}
