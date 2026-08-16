import { useState, useEffect } from 'react';
import { eventBus } from '@/lib/eventBus';

interface DataConnectorOptions {
  widgetId: string;
  dataSourceUrl?: string;
  refreshInterval?: number;
}

export function useDataConnector<T>(options: DataConnectorOptions, mockDataFactory: () => T) {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      // In a real application, we would use fetch() with the dataSourceUrl.
      // For this demo, we use a mock data factory with a simulated delay.
      await new Promise((resolve) => setTimeout(resolve, Math.random() * 800 + 200));
      setData(mockDataFactory());
    } catch (err: any) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();

    // Setup refresh interval if specified
    let intervalId: any;
    if (options.refreshInterval && options.refreshInterval > 0) {
      intervalId = setInterval(fetchData, options.refreshInterval * 1000);
    }

    // Listen to global refresh events
    const handleRefresh = (payload: { targetWidgetId?: string }) => {
      if (!payload.targetWidgetId || payload.targetWidgetId === options.widgetId) {
        fetchData();
      }
    };

    eventBus.on('widget:refresh', handleRefresh);

    return () => {
      if (intervalId) clearInterval(intervalId);
      eventBus.off('widget:refresh', handleRefresh);
    };
  }, [options.widgetId, options.dataSourceUrl, options.refreshInterval]);

  return { data, isLoading, error, refetch: fetchData };
}
