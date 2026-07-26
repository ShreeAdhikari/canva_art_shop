export type SearchResult = {
  id: string;
  title: string;
  artist: string;
  price: string;
  excerpt: string;
};

const sampleCatalog: SearchResult[] = [
  {
    id: 'aurora-forest',
    title: 'Aurora Forest Print',
    artist: 'Maya Lin',
    price: '$49.00',
    excerpt: 'A soft northern lights canvas print for serene interiors.',
  },
  {
    id: 'linen-minimal',
    title: 'Linen Minimal',
    artist: 'Noah Carter',
    price: '$39.00',
    excerpt: 'A minimalist composition in warm neutrals.',
  },
  {
    id: 'bold-ink',
    title: 'Bold Ink Strokes',
    artist: 'Aya Kim',
    price: '$59.00',
    excerpt: 'A contemporary abstract for modern living spaces.',
  },
];

export function searchProducts(query: string): SearchResult[] {
  if (!query) {
    return sampleCatalog;
  }

  const normalized = query.trim().toLowerCase();
  return sampleCatalog.filter(
    (item) =>
      item.title.toLowerCase().includes(normalized) ||
      item.artist.toLowerCase().includes(normalized) ||
      item.excerpt.toLowerCase().includes(normalized)
  );
}
