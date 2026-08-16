import React from 'react';
import { WidgetComponentProps } from './WidgetRegistry';

export default function KPICardWidget({ settings }: WidgetComponentProps) {
  const value = settings.value || '0';
  const trend = settings.trend || '+0%';
  const isPositive = trend.startsWith('+');

  return (
    <div className="flex flex-col justify-center h-full">
      <div className="text-3xl font-bold tracking-tight text-foreground">{value}</div>
      <p className={`text-sm font-medium mt-2 ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
        {trend} from last month
      </p>
    </div>
  );
}
