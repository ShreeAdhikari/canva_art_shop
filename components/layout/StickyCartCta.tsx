"use client";

import Link from 'next/link';

export default function StickyCartCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 bg-canvas border-t border-border-subtle p-4 shadow-[0_-4px_30px_-18px_rgba(0,0,0,0.18)] sm:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-2">
        <div>
          <p className="text-sm font-medium text-[var(--color-text-primary)]">Cart total</p>
          <p className="text-base font-semibold text-[var(--color-text-primary)]">$0.00 • 0 items</p>
        </div>
        <Link href="/cart" className="rounded-full bg-action-blue px-5 py-3 text-sm font-semibold text-white shadow-hover">
          View cart
        </Link>
      </div>
    </div>
  );
}
