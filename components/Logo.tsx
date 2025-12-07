import React from 'react';

export const Logo: React.FC = () => {
  return (
    <div className="flex items-center gap-3">
      {/* Abstract Torus Shape */}
      <div className="relative w-10 h-10">
        <svg viewBox="0 0 100 100" className="w-full h-full animate-spin-slow">
          <circle cx="50" cy="50" r="40" stroke="#7ba688" strokeWidth="12" fill="none" opacity="0.8" />
          <path d="M50 10 A 40 40 0 0 1 90 50" stroke="#9bcbc9" strokeWidth="12" fill="none" />
          <path d="M50 90 A 40 40 0 0 1 10 50" stroke="#e3e0b9" strokeWidth="12" fill="none" />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="text-2xl font-bold tracking-tight text-torus-dark">
          Torus<span className="text-torus-green">Lab</span>
        </span>
        <span className="text-[0.6rem] uppercase tracking-[0.2em] text-torus-green font-medium">
          The Future is Flow
        </span>
      </div>
    </div>
  );
};