"use client";

import React, { useEffect } from 'react';

type ToastProps = {
  message: string;
  duration?: number; // ms
  onClose?: () => void;
};

export default function Toast({ message, duration = 3000, onClose }: ToastProps) {
  useEffect(() => {
    const t = setTimeout(() => onClose?.(), duration);
    return () => clearTimeout(t);
  }, [duration, onClose]);

  return (
    <div className="fixed bottom-6 right-6 z-50 bg-[var(--color-text-primary)] text-white px-4 py-2 rounded-md shadow-md">
      {message}
    </div>
  );
}
