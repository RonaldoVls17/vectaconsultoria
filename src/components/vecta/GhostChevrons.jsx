import React from 'react';

export default function GhostChevrons({ className = '', size = 400, opacity = 0.06, color = '#FFFFFF' }) {
  return (
    <svg 
      width={size} 
      height={size * 0.67} 
      viewBox="0 0 60 40" 
      fill="none" 
      className={`absolute pointer-events-none select-none ${className}`}
      style={{ opacity }}
    >
      <path d="M4 4L18 20L4 36" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20 4L34 20L20 36" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="46" cy="20" r="3.5" fill={color} />
    </svg>
  );
}