import Link from 'next/link';
import Container from '../components/layout/Container';
import Section from '../components/layout/Section';

export default function Home() {
  return (
    <div className="bg-canvas text-[var(--color-text-primary)]">
      <Section className="bg-white">
        <Container className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-text-secondary)]">Canvas Print Shop</p>
            <h1 className="mt-6 text-5xl font-semibold leading-tight tracking-[-0.35px] text-[var(--color-text-primary)] sm:text-6xl">
              Curated art for the spaces you love.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--color-text-secondary)]">
              Discover premium canvas prints, fine art reproductions, and digital wall art presented in a luxury gallery experience.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/collections" className="inline-flex items-center justify-center rounded-pill bg-action-blue px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90">
                Browse collections
              </Link>
              <Link href="/search" className="inline-flex items-center justify-center rounded-pill border border-border-subtle bg-white px-6 py-3 text-sm font-semibold text-action-blue transition hover:bg-canvas-parchment">
                Search art
              </Link>
            </div>
          </div>

          <div className="rounded-[28px] border border-border-subtle bg-canvas-parchment p-8 shadow-hover">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-text-secondary)]">Featured category</p>
            <h2 className="mt-4 text-3xl font-semibold text-[var(--color-text-primary)]">Minimal landscapes</h2>
            <p className="mt-4 text-sm leading-7 text-[var(--color-text-secondary)]">Elevate your walls with calming prints designed for modern interiors and quiet spaces.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Link href="/collections/minimal" className="rounded-3xl bg-white px-4 py-3 text-sm font-semibold text-action-blue shadow-sm transition hover:-translate-y-0.5 hover:shadow-hover">
                Explore minimal
              </Link>
              <Link href="/products/aurora-forest" className="rounded-3xl bg-white px-4 py-3 text-sm font-semibold text-action-blue shadow-sm transition hover:-translate-y-0.5 hover:shadow-hover">
                View best seller
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-canvas-parchment">
        <Container className="grid gap-6 md:grid-cols-3">
          {['Fine art canvas', 'Gallery-ready prints', 'Digital downloads'].map((feature) => (
            <div key={feature} className="rounded-3xl bg-white p-6 shadow-hover">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-text-secondary)]">{feature}</p>
              <p className="mt-3 text-base leading-7 text-[var(--color-text-primary)]">Premium quality, curated collections, and fast digital delivery.</p>
            </div>
          ))}
        </Container>
      </Section>
    </div>
  );
}
