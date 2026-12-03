import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../../components/ProductCard/ProductCard';

export const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter((p) => {
      const hay = `${p.name} ${p.reference} ${p.brand} ${p.watchType} ${p.gender} ${p.dialColour} ${p.movementType} ${p.caseMaterial} ${p.strapMaterial}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams(query.trim() ? { q: query.trim() } : {});
  };

  return (
    <div className="bg-[#F7F6F2] min-h-[70vh] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#7E8C7B] mb-2">
            Catalogue Search
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#252D29]">Search Results</h1>
          <form onSubmit={handleSubmit} className="mt-6 flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#737A75] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by watch name, reference, brand, or dial colour..."
                className="w-full bg-[#FFFFFF] border border-[#E5E3DC] pl-10 pr-4 py-3 text-sm text-[#252D29] focus:outline-none focus:border-[#252D29]"
              />
            </div>
            <button
              type="submit"
              className="bg-[#252D29] text-white text-xs uppercase tracking-[0.16em] px-6 py-3"
            >
              Search
            </button>
          </form>
        </div>

        <p className="text-xs text-[#737A75] mb-6">
          {results.length} {results.length === 1 ? 'timepiece' : 'timepieces'} found
          {query.trim() ? ` for “${query.trim()}”` : ''}.
        </p>

        {results.length === 0 ? (
          <div className="bg-[#FFFFFF] border border-[#E5E3DC] p-12 text-center">
            <p className="font-serif text-2xl text-[#252D29] mb-2">No matching watches</p>
            <p className="text-sm text-[#737A75] mb-6">
              Try a broader term or browse all curated collections.
            </p>
            <Link
              to="/collections"
              className="inline-block bg-[#252D29] text-white text-xs uppercase tracking-[0.16em] px-6 py-3"
            >
              View All Collections
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {results.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
