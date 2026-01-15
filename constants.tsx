
import React from 'react';

export const COLORS = {
  background: '#000000',
  surface: '#0A0A0A',
  card: 'rgba(15, 15, 15, 0.8)',
  border: 'rgba(255, 255, 255, 0.08)',
  accent: '#fff',
  muted: '#888',
  status: {
    green: '#10b981',
    yellow: '#f59e0b',
    red: '#ef4444'
  }
};

export const GRID_TEXTURE = (
  <svg className="absolute inset-0 w-full h-full opacity-[0.03] pointer-events-none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#grid)" />
  </svg>
);

export const DIAMOND_PATTERN = (
  <div className="absolute bottom-0 left-0 w-full h-[300px] opacity-20 pointer-events-none overflow-hidden">
     <div className="flex flex-wrap gap-2 justify-center mt-20">
        {Array.from({ length: 1200 }).map((_, i) => (
          <div key={i} className="w-1 h-1 bg-white rotate-45" style={{ opacity: Math.random() * 0.4 }} />
        ))}
     </div>
  </div>
);
