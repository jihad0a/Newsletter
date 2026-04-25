import React from 'react';

interface LogoProps {
  className?: string;
  height?: number | string;
}

/**
 * Official StyTab Logo using the user-provided PNG.
 * Includes background removal logic via CSS mix-blend-mode.
 */
export default function Logo({ className = "", height }: LogoProps) {
  return (
    <div 
      className={`flex items-center select-none ${className}`}
      style={{ 
        height: height ? (typeof height === 'number' ? `${height}px` : height) : '100%',
        // Background removal trick for logos on white/light backgrounds
        mixBlendMode: 'multiply'
      }}
    >
      <img 
        src="/logo.png" 
        alt="StyTab Official Logo" 
        className="h-full w-auto object-contain block contrast-125"
        draggable={false}
        loading="eager"
        fetchpriority="high"
      />
    </div>
  );
}
