"use client";

import React from 'react';

type CheckboxProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  label?: string;
  checked?: boolean;
};

export default function Checkbox({ label, checked, className = '', ...props }: CheckboxProps) {
  return (
    <label className={`inline-flex items-center gap-3 cursor-pointer ${className}`}>
      <input
        type="checkbox"
        defaultChecked={checked}
        className="w-5 h-5 rounded-sm border border-border-subtle text-action-blue focus:outline-none focus-visible:ring-2 focus-visible:ring-action-blue-focus"
        {...props}
      />
      {label && <span className="text-sm text-[var(--color-text-primary)]">{label}</span>}
    </label>
  );
}
