import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, Search, ArrowUpDown, Plus, Minus } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../../components/ProductCard/ProductCard';

type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc';

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-2500', label: 'Under $2,500', min: 0, max: 2499 },
  { id: '2500-4000', label: '$2,500 – $4,000', min: 2500, max: 4000 },
  { id: 'over-4000', label: 'Over $4,000', min: 4001, max: Infinity },
];

export const CollectionsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGender, setSelectedGender] = useState<string>(
    searchParams.get('gender') || 'All'
  );
  const [selectedType, setSelectedType] = useState<string>(
    searchParams.get('type') || 'All'
  );
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [selectedStrap, setSelectedStrap] = useState<string>('All');
  const [selectedCase, setSelectedCase] = useState<string>('All');
  const [selectedDial, setSelectedDial] = useState<string>('All');
  const [selectedMovement, setSelectedMovement] = useState<string>('All');
  const [selectedAvailability, setSelectedAvailability] = useState<string>('All');
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>(
    (searchParams.get('sort') as SortOption) || 'featured'
  );

  useEffect(() => {
    const g = searchParams.get('gender');
    const t = searchParams.get('type');
    const s = searchParams.get('sort') as SortOption | null;
    if (g) setSelectedGender(g);
    if (t) setSelectedType(t);
    if (s) setSortBy(s);
  }, [searchParams]);

  const brands = useMemo(() => ['All', ...Array.from(new Set(PRODUCTS.map((p) => p.brand)))], []);
  const dials = useMemo(() => ['All', ...Array.from(new Set(PRODUCTS.map((p) => p.dialColour)))], []);

  const filteredProducts = useMemo(() => {
    const range = PRICE_RANGES.find((r) => r.id === selectedPriceRange) || PRICE_RANGES[0];

    const list = PRODUCTS.filter((p) => {
      if (selectedGender !== 'All' && p.gender !== selectedGender) return false;
      if (selectedType !== 'All' && p.watchType !== selectedType) return false;
      if (selectedBrand !== 'All' && p.brand !== selectedBrand) return false;
      if (selectedStrap !== 'All' && p.strapMaterial !== selectedStrap) return false;
      if (selectedCase !== 'All' && p.caseMaterial !== selectedCase) return false;
      if (selectedDial !== 'All' && p.dialColour !== selectedDial) return false;
      if (selectedMovement !== 'All' && p.movementType !== selectedMovement) return false;
      if (selectedAvailability !== 'All' && p.availability !== selectedAvailability) return false;
      if (p.price < range.min || p.price > range.max) return false;

      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const hay = `${p.name} ${p.reference} ${p.brand} ${p.dialColour} ${p.watchType} ${p.movementType}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'newest') {
      sorted.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
    } else {
      sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }
    return sorted;
  }, [
    selectedGender,
    selectedType,
    selectedBrand,
    selectedStrap,
    selectedCase,
    selectedDial,
    selectedMovement,
    selectedAvailability,
    selectedPriceRange,
    searchTerm,
    sortBy,
  ]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedGender('All');
    setSelectedType('All');
    setSelectedBrand('All');
    setSelectedStrap('All');
    setSelectedCase('All');
    setSelectedDial('All');
    setSelectedMovement('All');
    setSelectedAvailability('All');
    setSelectedPriceRange('all');
    setSortBy('featured');
    setSearchParams({});
  };

  const renderFilterSection = () => (
    <div className="bg-[#FFFFFF] border border-[#E5E3DC] p-5">
      <div className="flex items-center justify-between border-b border-[#E5E3DC] pb-3.5 mb-2">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#252D29]">
          <SlidersHorizontal className="w-3.5 h-3.5" />
          Filter By
        </span>
        <button
          type="button"
          onClick={resetFilters}
          className="text-[11px] uppercase tracking-[0.12em] text-[#737A75] hover:text-[#252D29] underline"
        >
          Clear All
        </button>
      </div>

      <div className="divide-y divide-[#E5E3DC]">
        <AccordionFilterGroup
          label="Category"
          options={['All', "Men's", "Women's", 'Unisex']}
          value={selectedGender}
          onChange={setSelectedGender}
          defaultOpen
        />

        <AccordionFilterGroup
          label="Collection / Type"
          options={['All', 'Classic', 'Chronograph', 'Automatic', 'Everyday']}
          value={selectedType}
          onChange={setSelectedType}
          defaultOpen
        />

        <AccordionPriceGroup
          label="Price"
          ranges={PRICE_RANGES}
          value={selectedPriceRange}
          onChange={setSelectedPriceRange}
        />

        <AccordionFilterGroup
          label="Brands"
          options={brands}
          value={selectedBrand}
          onChange={setSelectedBrand}
        />

        <AccordionFilterGroup
          label="Movement"
          options={['All', 'Automatic', 'Manual Mechanical', 'Quartz']}
          value={selectedMovement}
          onChange={setSelectedMovement}
        />

        <AccordionFilterGroup
          label="Strap Material"
          options={['All', 'Leather', 'Stainless Steel', 'Mesh']}
          value={selectedStrap}
          onChange={setSelectedStrap}
        />

        <AccordionFilterGroup
          label="Case Material"
          options={['All', 'Stainless Steel', 'Champagne Gold PVD']}
          value={selectedCase}
          onChange={setSelectedCase}
        />

        <AccordionFilterGroup
          label="Dial Color"
          options={dials}
          value={selectedDial}
          onChange={setSelectedDial}
        />

        <AccordionFilterGroup
          label="Availability"
          options={['All', 'In Stock', 'Limited Stock', 'By Inquiry']}
          value={selectedAvailability}
          onChange={setSelectedAvailability}
        />
      </div>
    </div>
  );

  return (
    <div className="bg-[#F7F6F2] min-h-screen">
      {/* Collection Banner */}
      <section className="bg-[#FFFFFF] border-b border-[#E5E3DC] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#7E8C7B] font-semibold mb-2">
            WatchMe Catalogue
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#252D29]">
            {selectedGender !== 'All'
              ? `${selectedGender} Timepieces`
              : selectedType !== 'All'
              ? `${selectedType} Collection`
              : 'All Watch Collections'}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#737A75] max-w-2xl">
            Explore our selection of mechanical, automatic, chronograph, and classic timepieces. Filter by proportion, movement, and material to find your match.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {/* Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E5E3DC]">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#737A75] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search watches, references, brands..."
                className="w-full bg-[#FFFFFF] border border-[#E5E3DC] pl-10 pr-4 py-2.5 text-sm text-[#252D29] placeholder:text-[#737A75] focus:outline-none focus:border-[#252D29]"
              />
            </div>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 bg-[#FFFFFF] border border-[#E5E3DC] px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-[#252D29]"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Filters
            </button>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-4">
            <span className="text-xs text-[#737A75]">
              Showing <strong className="text-[#252D29] font-medium">{filteredProducts.length}</strong>{' '}
              {filteredProducts.length === 1 ? 'timepiece' : 'timepieces'}
            </span>

            <div className="inline-flex items-center gap-2 bg-[#FFFFFF] border border-[#E5E3DC] px-3 py-2">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#737A75]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort watches"
                className="bg-transparent text-xs text-[#252D29] focus:outline-none pr-2"
              >
                <option value="featured">Sort By: Featured</option>
                <option value="newest">Sort By: Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main Grid + Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            {renderFilterSection()}
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="bg-[#FFFFFF] border border-[#E5E3DC] p-12 text-center">
                <p className="font-serif text-2xl text-[#252D29] mb-2">
                  No timepieces match your current filters
                </p>
                <p className="text-sm text-[#737A75] mb-6">
                  Try adjusting your search or resetting the selected criteria.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="bg-[#252D29] text-white text-xs uppercase tracking-[0.14em] px-6 py-3 hover:bg-[#38433d] transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#252D29]/45"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative w-full max-w-xs bg-[#F7F6F2] h-full p-5 overflow-y-auto shadow-2xl animate-fade-in">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E5E3DC]">
              <span className="font-serif text-xl text-[#252D29]">Filters</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1 text-[#252D29]"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {renderFilterSection()}
            <div className="mt-6 pt-4 border-t border-[#E5E3DC]">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full bg-[#252D29] text-white text-xs uppercase tracking-[0.14em] py-3"
              >
                Show {filteredProducts.length} Results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const AccordionFilterGroup: React.FC<{
  label: string;
  options: string[];
  value: string;
  onChange: (val: string) => void;
  defaultOpen?: boolean;
}> = ({ label, options, value, onChange, defaultOpen = false }) => {
  const [open, setOpen] = useState(defaultOpen || value !== 'All');

  return (
    <div className="py-3.5">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between text-left text-sm font-medium text-[#252D29]"
      >
        <span>{label}</span>
        {open ? <Minus className="w-3.5 h-3.5 text-[#737A75]" /> : <Plus className="w-3.5 h-3.5 text-[#737A75]" />}
      </button>
      {open && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {options.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => onChange(opt)}
              className={`px-2.5 py-1 text-xs border transition-colors ${
                value === opt
                  ? 'bg-[#E7ECE6] border-[#7E8C7B] text-[#252D29] font-medium'
                  : 'bg-[#F7F6F2] border-[#E5E3DC] text-[#737A75] hover:border-[#252D29] hover:text-[#252D29]'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const AccordionPriceGroup: React.FC<{
  label: string;
  ranges: { id: string; label: string }[];
  value: string;
  onChange: (val: string) => void;
}> = ({ label, ranges, value, onChange }) => {
  const [open, setOpen] = useState(value !== 'all');

  return (
    <div className="py-3.5">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between text-left text-sm font-medium text-[#252D29]"
      >
        <span>{label}</span>
        {open ? <Minus className="w-3.5 h-3.5 text-[#737A75]" /> : <Plus className="w-3.5 h-3.5 text-[#737A75]" />}
      </button>
      {open && (
        <div className="mt-3 space-y-1">
          {ranges.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => onChange(r.id)}
              className={`w-full text-left px-2.5 py-1.5 text-xs transition-colors ${
                value === r.id
                  ? 'bg-[#E7ECE6] text-[#252D29] font-medium'
                  : 'text-[#737A75] hover:text-[#252D29]'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
