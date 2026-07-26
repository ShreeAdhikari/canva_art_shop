import Link from 'next/link';

const links = [
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
];

export default function Footer() {
  return (
    <footer className="bg-canvas-parchment text-[var(--color-text-secondary)]">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-8 py-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[var(--color-text-primary)]">Canvas Print Shop</p>
            <p className="mt-3 max-w-xl text-sm leading-6">A premium art shop experience for curated canvas prints and digital wall art.</p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm hover:text-action-blue">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="mt-10 border-t border-border-subtle pt-6 text-xs text-[var(--color-text-secondary)]">
          © {new Date().getFullYear()} Canvas Print Shop. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
