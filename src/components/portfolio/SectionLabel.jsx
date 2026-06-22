import React from 'react';

export default function SectionLabel({ index, label }) {
  return (
    <div className="flex items-center gap-3 mb-8">
      <span className="font-mono text-xs tracking-widest text-muted-foreground">
        SECTION_{String(index).padStart(2, '0')}
      </span>
      <div className="h-px flex-1 bg-border" />
      <span className="font-mono text-xs tracking-widest text-primary">
        // {label}
      </span>
    </div>
  );
}