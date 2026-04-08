import React from 'react';

export function VectaChevrons({ variant = 'full', size = 40, className = '' }) {
  const scale = size / 40;
  const w = 60 * scale;
  const h = 40 * scale;

  const colors = {
    full: { c1: '#0F172A', c2: '#0284C7', dot: '#E11D48' },
    light: { c1: '#FFFFFF', c2: '#FFFFFF', dot: '#FFFFFF' },
    ghost: { c1: 'currentColor', c2: 'currentColor', dot: 'currentColor' },
  };

  const c = colors[variant] || colors.full;

  return (
    <svg width={w} height={h} viewBox="0 0 60 40" fill="none" className={className}>
      <path d="M4 4L18 20L4 36" stroke={c.c1} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M20 4L34 20L20 36" stroke={c.c2} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="46" cy="20" r="4.5" fill={c.dot} />
    </svg>
  );
}

export function VectaWordmark({ variant = 'dark', className = '' }) {
  const color = variant === 'light' ? '#FFFFFF' : '#0F172A';
  return (
    <span className={`font-inter font-extrabold text-xl tracking-tight ${className}`} style={{ color }}>
      VECTA
    </span>
  );
}

export default function VectaLogo({ variant = 'full', textVariant = 'dark', size = 32, className = '' }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <VectaChevrons variant={variant} size={size} />
      <VectaWordmark variant={textVariant} />
    </div>
  );
}