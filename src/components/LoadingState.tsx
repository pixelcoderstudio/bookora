import React from 'react';

export const LoadingState: React.FC<{ count?: number }> = ({ count = 8 }) => (
  <div
    className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4"
    aria-busy="true"
    aria-label="Loading books"
  >
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="animate-pulse">
        <div className="aspect-[2/3] rounded-2xl bg-[#ECE4D5]" />
        <div className="mt-3 h-3 w-1/3 rounded bg-[#ECE4D5]" />
        <div className="mt-2 h-4 w-4/5 rounded bg-[#ECE4D5]" />
        <div className="mt-2 h-3 w-1/2 rounded bg-[#ECE4D5]" />
      </div>
    ))}
  </div>
);
