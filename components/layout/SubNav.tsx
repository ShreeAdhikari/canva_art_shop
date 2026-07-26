import Link from 'next/link';

const items = [
  { label: 'Featured collections', href: '/collections' },
  { label: 'Best sellers', href: '/collections/best-sellers' },
  { label: 'New arrivals', href: '/collections/new-arrivals' },
  { label: 'Gift guides', href: '/collections/gifts' },
];

export default function SubNav() {
  return (
    <div className="hidden sm:block border-t border-border-subtle bg-canvas-parchment/90 backdrop-blur-sm">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-8">
        <div className="flex items-center justify-between gap-6 py-3 text-sm font-semibold text-[var(--color-text-primary)]">
          <nav className="flex flex-wrap gap-4">
            {items.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-action-blue">
                {item.label}
              </Link>
            ))}
          </nav>
          <Link href="/collections" className="rounded-pill border border-border-subtle bg-canvas px-4 py-2 text-sm font-semibold text-action-blue transition hover:bg-canvas-parchment">
            Browse Gallery
          </Link>
        </div>
      </div>
    </div>
  );
}
