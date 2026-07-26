import Link from 'next/link';
import { searchProducts } from '../../lib/search';

type SearchPageProps = {
  searchParams: {
    q?: string;
  };
};

export const metadata = {
  title: 'Search — Canvas Print Shop',
  description: 'Search premium canvas art and digital prints',
};

export default function SearchPage({ searchParams }: SearchPageProps) {
  const query = searchParams.q ?? '';
  const results = searchProducts(query);

  return (
    <main className="min-h-screen bg-canvas py-12">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.24em] text-[var(--color-text-secondary)]">Search</p>
          <h1 className="mt-3 text-3xl font-semibold text-[var(--color-text-primary)]">Search results for &quot;{query || 'all art'}&quot;</h1>
        </div>

        {results.length === 0 ? (
          <div className="rounded-3xl border border-border-subtle bg-canvas-parchment p-8 text-center text-[var(--color-text-secondary)]">
            No results found. Try another term.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((item) => (
              <Link key={item.id} href={`/products/${item.id}`} className="rounded-3xl border border-border-subtle bg-white p-6 transition hover:-translate-y-1 hover:shadow-hover">
                <p className="text-sm font-semibold text-action-blue">{item.artist}</p>
                <h2 className="mt-3 text-xl font-semibold text-[var(--color-text-primary)]">{item.title}</h2>
                <p className="mt-3 text-sm leading-6 text-[var(--color-text-secondary)]">{item.excerpt}</p>
                <p className="mt-6 text-lg font-semibold text-[var(--color-text-primary)]">{item.price}</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
