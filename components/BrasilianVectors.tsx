import React from 'react';

export const AmazonLeafVector: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 100 100" className={className} fill="currentColor">
    <path d="M50 95 C 20 95 5 70 5 50 C 5 25 30 5 50 5 C 70 5 95 30 95 50 C 95 75 70 95 50 95 Z M 50 10 C 35 30 35 70 50 90 C 65 70 65 30 50 10 Z" opacity="0.8"/>
    <path d="M50 10 L 50 90" stroke="currentColor" strokeWidth="2" fill="none"/>
    <path d="M50 30 L 70 20" stroke="currentColor" strokeWidth="1" fill="none"/>
    <path d="M50 50 L 75 45" stroke="currentColor" strokeWidth="1" fill="none"/>
    <path d="M50 70 L 70 75" stroke="currentColor" strokeWidth="1" fill="none"/>
    <path d="M50 30 L 30 20" stroke="currentColor" strokeWidth="1" fill="none"/>
    <path d="M50 50 L 25 45" stroke="currentColor" strokeWidth="1" fill="none"/>
    <path d="M50 70 L 30 75" stroke="currentColor" strokeWidth="1" fill="none"/>
  </svg>
);

export const PaulistaVector: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 200 100" className={className} fill="currentColor">
    {/* MASP Structure */}
    <rect x="40" y="30" width="120" height="40" rx="2" opacity="0.9" />
    <rect x="50" y="70" width="10" height="30" opacity="0.8" />
    <rect x="140" y="70" width="10" height="30" opacity="0.8" />
    {/* Abstract Buildings Background */}
    <rect x="10" y="40" width="20" height="60" opacity="0.3" />
    <rect x="170" y="20" width="20" height="80" opacity="0.3" />
    <rect x="80" y="10" width="15" height="20" opacity="0.2" />
    <rect x="110" y="5" width="20" height="25" opacity="0.2" />
  </svg>
);

export const SugarloafVector: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 200 100" className={className} fill="currentColor">
    {/* Hill 1 */}
    <path d="M10 100 Q 40 40 70 100 Z" opacity="0.6" />
    {/* Hill 2 (Sugarloaf) */}
    <path d="M60 100 Q 110 10 160 100 Z" opacity="0.8" />
    {/* Cable car line (abstract) */}
    <line x1="40" y1="60" x2="110" y2="40" stroke="currentColor" strokeWidth="1" opacity="0.5" />
    <circle cx="75" cy="50" r="2" />
  </svg>
);

export const TechPattern: React.FC<{ className?: string }> = ({ className }) => (
  <svg width="100%" height="100%" className={className}>
    <defs>
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.1"/>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#grid)" />
  </svg>
);