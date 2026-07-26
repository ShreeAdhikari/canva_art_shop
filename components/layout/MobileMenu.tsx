"use client";

import Link from 'next/link';

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

const items = [
  { label: 'Collections', href: '/collections' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'FAQ', href: '/faq' },
];

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 p-6 backdrop-blur-sm" onClick={onClose}>
      <div className="h-full w-full max-w-xs rounded-3xl bg-canvas p-6 shadow-xl" onClick={(event) => event.stopPropagation()}>
        <div className="mb-6 flex items-center justify-between">
          <p className="text-lg font-semibold text-[var(--color-text-primary)]">Menu</p>
          <button aria-label="Close menu" onClick={onClose} className="text-[var(--color-text-secondary)]">✕</button>
        </div>
        <nav className="flex flex-col gap-4 text-base text-[var(--color-text-primary)]">
          {items.map((item) => (
            <Link key={item.href} href={item.href} onClick={onClose} className="rounded-xl px-3 py-3 hover:bg-canvas-parchment">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
