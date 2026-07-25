"use client";

import React, { useEffect } from 'react';

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  children?: React.ReactNode;
};

export default function Modal({ open, onClose, title, children }: ModalProps) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    if (open) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} aria-hidden="true" />
      <div className="relative bg-canvas rounded-md shadow-lg max-w-lg w-full p-6 z-10">
        <div className="flex items-start justify-between">
          {title && <h2 className="text-xl font-semibold">{title}</h2>}
          <button aria-label="Close" onClick={onClose} className="ml-4 text-[var(--color-text-secondary)]">✕</button>
        </div>
        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
}
