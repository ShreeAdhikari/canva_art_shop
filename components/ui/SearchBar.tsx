"use client";

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';

const suggestions = [
  'Abstract landscape',
  'Minimal canvas art',
  'Black and white print',
  'Modern gallery wall',
  'Botanical study',
];

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(-1);
  const router = useRouter();

  const filtered = useMemo(
    () => (query ? suggestions.filter((item) => item.toLowerCase().includes(query.toLowerCase())) : suggestions),
    [query]
  );

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push(`/search?q=${encodeURIComponent(query)}`);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((current) => Math.min(current + 1, filtered.length - 1));
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((current) => Math.max(current - 1, 0));
    }
    if (event.key === 'Enter' && activeIndex >= 0) {
      event.preventDefault();
      const value = filtered[activeIndex];
      setQuery(value);
      router.push(`/search?q=${encodeURIComponent(value)}`);
    }
  }

  return (
    <form role="search" onSubmit={onSubmit} className="relative">
      <label htmlFor="site-search" className="sr-only">Search art</label>
      <input
        id="site-search"
        name="q"
        role="combobox"
        autoComplete="off"
        aria-haspopup="listbox"
        aria-expanded={query.length > 0}
        aria-controls="search-suggestions"
        aria-activedescendant={activeIndex >= 0 ? `search-suggestion-${activeIndex}` : undefined}
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setActiveIndex(-1);
        }}
        onKeyDown={onKeyDown}
        placeholder="Search art, collections, artists"
        className="w-full rounded-full border border-border-subtle bg-canvas px-4 py-3 text-sm text-[var(--color-text-primary)] outline-none transition focus:border-action-blue focus:ring-2 focus:ring-action-blue-focus"
      />
      {query.length > 0 && (
        <ul id="search-suggestions" role="listbox" className="absolute left-0 right-0 z-20 mt-2 max-h-52 overflow-auto rounded-2xl border border-border-subtle bg-white shadow-hover">
          {filtered.map((item, index) => {
            const itemId = `search-suggestion-${index}`;
            return (
              <li key={item} role="option" aria-selected={index === activeIndex} id={itemId}>
                <button
                  type="button"
                  onClick={() => router.push(`/search?q=${encodeURIComponent(item)}`)}
                  className={`w-full px-4 py-3 text-left text-sm ${index === activeIndex ? 'bg-action-blue/10' : 'bg-transparent'} hover:bg-action-blue/10`}
                >
                  {item}
                </button>
              </li>
            );
          })}
          {filtered.length === 0 && <li className="px-4 py-3 text-sm text-[var(--color-text-secondary)]">No suggestions found</li>}
        </ul>
      )}
    </form>
  );
}
