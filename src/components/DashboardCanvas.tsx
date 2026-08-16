import React from 'react';
import { Responsive, useContainerWidth, Layout, ResponsiveLayouts } from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import { useDashboardStore } from '@/store/useDashboardStore';
import WidgetWrapper from '@/widgets/WidgetWrapper';

export default function DashboardCanvas() {
  const { width, containerRef } = useContainerWidth();
  const { layouts, widgets, isEditing, updateLayouts } = useDashboardStore();

  const handleLayoutChange = (currentLayout: Layout, allLayouts: ResponsiveLayouts) => {
    if (isEditing) {
      // Prevent infinite loops by checking if the layouts actually changed
      const currentLayoutsStr = JSON.stringify(layouts);
      const newLayoutsStr = JSON.stringify({ ...layouts, ...allLayouts });
      
      if (currentLayoutsStr !== newLayoutsStr) {
        updateLayouts(allLayouts);
      }
    }
  };

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-background p-4 md:p-8" ref={containerRef}>
      <Responsive
        className="layout"
        width={width}
        layouts={layouts}
        breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
        cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
        rowHeight={100}
        onLayoutChange={handleLayoutChange}
        dragConfig={{ enabled: isEditing, handle: '.drag-handle' }}
        resizeConfig={{ enabled: isEditing }}
        margin={[16, 16]}
        containerPadding={[0, 0]}
      >
        {layouts.lg.map((l) => {
          const widget = widgets[l.i];
          if (!widget) return <div key={l.i} />;
          
          return (
            <div key={l.i}>
              <WidgetWrapper widget={widget} />
            </div>
          );
        })}
      </Responsive>
      
      {Object.keys(widgets).length === 0 && (
        <div className="flex flex-col items-center justify-center h-[60vh] text-center border-2 border-dashed border-border rounded-xl mt-4">
          <div className="bg-muted p-4 rounded-full mb-4">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="3" y1="9" x2="21" y2="9"></line>
              <line x1="9" y1="21" x2="9" y2="9"></line>
            </svg>
          </div>
          <h3 className="text-xl font-semibold mb-2">No widgets yet</h3>
          <p className="text-muted-foreground max-w-sm">
            Click "Edit Dashboard" and use the sidebar to add widgets to your canvas.
          </p>
        </div>
      )}
    </div>
  );
}
