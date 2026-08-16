import React from 'react';
import { WidgetComponentProps } from './WidgetRegistry';

export default function TextNoteWidget({ settings, isEditing }: WidgetComponentProps) {
  const [text, setText] = React.useState(settings.text || 'Enter your note here...');

  return (
    <div className="w-full h-full overflow-auto">
      {isEditing ? (
        <textarea
          className="w-full h-full p-2 bg-transparent border-none resize-none focus:outline-none focus:ring-0 text-foreground"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your notes..."
        />
      ) : (
        <div className="whitespace-pre-wrap text-foreground">{text}</div>
      )}
    </div>
  );
}
