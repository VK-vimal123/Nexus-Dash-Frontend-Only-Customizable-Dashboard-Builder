import React from 'react';
import { WidgetComponentProps } from './WidgetRegistry';

const data = [
  { id: 1, name: 'John Doe', role: 'Developer', status: 'Active' },
  { id: 2, name: 'Jane Smith', role: 'Designer', status: 'Inactive' },
  { id: 3, name: 'Mike Johnson', role: 'Manager', status: 'Active' },
  { id: 4, name: 'Sara Wilson', role: 'QA', status: 'Active' },
];

export default function DataTableWidget({ settings }: WidgetComponentProps) {
  return (
    <div className="w-full h-full overflow-auto">
      <table className="w-full text-sm text-left">
        <thead className="text-xs uppercase bg-muted text-muted-foreground">
          <tr>
            <th className="px-4 py-3 rounded-tl-md">Name</th>
            <th className="px-4 py-3">Role</th>
            <th className="px-4 py-3 rounded-tr-md">Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.id} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
              <td className="px-4 py-3 font-medium text-foreground">{row.name}</td>
              <td className="px-4 py-3 text-muted-foreground">{row.role}</td>
              <td className="px-4 py-3">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${row.status === 'Active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'}`}>
                  {row.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
