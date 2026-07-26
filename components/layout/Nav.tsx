"use client";

import Link from 'next/link';
import { useState } from 'react';
import SearchBar from '../ui/SearchBar';
import MobileMenu from './MobileMenu';

const navigation = [
  { label: 'Collections', href: '/collections' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'FAQ', href: '/faq' },
];

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="flex items-center justify-between gap-4 py-3 text-sm text-[var(--color-text-primary)]">
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-subtle bg-canvas text-[var(--color-text-primary)] sm:hidden"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <span className="text-lg">☰</span>
        </button>
        <div className="flex items-center gap-4">
          <Link href="/" className="text-lg font-semibold tracking-tight text-[var(--color-text-primary)]">
            Canvas
          </Link>
          <div className="hidden items-center gap-6 sm:flex">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-action-blue">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex flex-1 items-center justify-end gap-4 sm:justify-between">
          <div className="hidden sm:block sm:w-full sm:max-w-sm">
            <SearchBar />
          </div>
          <div className="flex items-center gap-3">
            <Link href="/wishlist" className="rounded-full p-3 text-[var(--color-text-primary)] hover:bg-canvas-parchment">
              ♥
              <span className="sr-only">Wishlist</span>
            </Link>
            <Link href="/cart" className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-canvas px-4 py-2 text-sm font-semibold text-[var(--color-text-primary)] hover:border-action-blue">
              <span>Cart</span>
              <span className="rounded-full bg-action-blue px-2 py-0.5 text-xs font-semibold text-white">0</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
