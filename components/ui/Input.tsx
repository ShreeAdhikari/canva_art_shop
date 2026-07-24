"use client";

import React from 'react';

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string | null;
};

export default function Input({ label, error, className = '', ...props }: InputProps) {
  return (
    <label className="block">
      {label && <span className="block mb-2 text-sm font-medium text-[var(--color-text-primary)]">{label}</span>}
      <input
        className={`w-full px-4 py-2 border border-border-subtle rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-action-blue-focus ${className}`}
        {...props}
      />
      {error && <p role="alert" className="mt-1 text-xs text-[var(--color-alert-red)]">{error}</p>}
    </label>
  );
}
