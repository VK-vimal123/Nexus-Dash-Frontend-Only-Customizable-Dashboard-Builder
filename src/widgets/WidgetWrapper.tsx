import React, { Suspense, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Settings, X, GripHorizontal } from 'lucide-react';
import { widgetRegistry } from './WidgetRegistry';
import { useDashboardStore, WidgetConfig } from '@/store/useDashboardStore';

interface WidgetWrapperProps {
  widget: WidgetConfig;
}

export default function WidgetWrapper({ widget }: WidgetWrapperProps) {
  const { isEditing, removeWidget, updateWidgetConfig } = useDashboardStore();
  const [showSettings, setShowSettings] = useState(false);
  
  const registryEntry = widgetRegistry[widget.type];
  
  if (!registryEntry) return null;
  const WidgetComponent = registryEntry.component;

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateWidgetConfig(widget.id, { title: e.target.value });
  };

  return (
    <Card className="w-full h-full flex flex-col relative overflow-hidden group">
      {isEditing && !showSettings && (
        <div className="absolute top-0 left-0 right-0 h-8 bg-muted/50 flex items-center justify-between px-2 cursor-move drag-handle z-10 opacity-0 group-hover:opacity-100 transition-opacity">
          <GripHorizontal className="w-4 h-4 text-muted-foreground" />
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setShowSettings(true)}>
              <Settings className="w-3 h-3 text-muted-foreground" />
            </Button>
            <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive hover:text-destructive hover:bg-destructive/10" onClick={(e) => { e.stopPropagation(); removeWidget(widget.id); }}>
              <X className="w-3 h-3" />
            </Button>
          </div>
        </div>
      )}
      
      {showSettings ? (
        <div className="absolute inset-0 bg-background/95 backdrop-blur-sm z-20 flex flex-col p-4 animate-in fade-in zoom-in-95 duration-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-lg">Widget Settings</h3>
            <Button variant="ghost" size="icon" onClick={() => setShowSettings(false)}>
              <X className="w-5 h-5" />
            </Button>
          </div>
          <div className="flex flex-col gap-4 flex-1 overflow-auto">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium">Title</label>
              <input 
                type="text" 
                value={widget.title} 
                onChange={handleTitleChange}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>
            {/* Future settings specific to widget type would go here */}
          </div>
          <div className="pt-4 mt-auto border-t border-border">
            <Button className="w-full" onClick={() => setShowSettings(false)}>Done</Button>
          </div>
        </div>
      ) : null}

      <CardHeader className={`pb-2 pt-4 px-4 flex-none ${isEditing ? 'mt-4' : ''}`}>
        <CardTitle className="text-sm font-semibold text-muted-foreground flex items-center justify-between">
          {widget.title}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="flex-1 p-4 pt-0 min-h-0 overflow-hidden relative">
        <Suspense fallback={<div className="absolute inset-0 flex items-center justify-center text-muted-foreground text-sm animate-pulse">Loading...</div>}>
          <WidgetComponent 
            id={widget.id} 
            title={widget.title} 
            settings={widget.settings || {}} 
            isEditing={isEditing} 
          />
        </Suspense>
      </CardContent>
    </Card>
  );
}
