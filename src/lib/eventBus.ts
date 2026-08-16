import mitt from 'mitt';

type Events = {
  'widget:filter': { sourceWidgetId: string; filterKey: string; filterValue: any };
  'widget:refresh': { targetWidgetId?: string }; // if undefined, refresh all
  'dashboard:save': undefined;
};

export const eventBus = mitt<Events>();
