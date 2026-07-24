"use client";

import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'pearl';
  size?: 'sm' | 'md' | 'lg';
};

export default function Button({ variant = 'primary', size = 'md', className = '', children, ...props }: ButtonProps) {
  const base = 'inline-flex items-center justify-center font-medium rounded-pill transition-transform disabled:opacity-50';
  const sizes: Record<string, string> = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  const variants: Record<string, string> = {
    primary: `bg-action-blue text-white hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-action-blue-focus`,
    secondary: `bg-white border border-border-subtle text-action-blue hover:bg-canvas-parchment`,
    pearl: `bg-[var(--color-surface-pearl,#fafafc)] text-[var(--color-text-primary,#1d1d1d)]`,
  };

  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
