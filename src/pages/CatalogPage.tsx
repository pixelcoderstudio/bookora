import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, LayoutGrid, List, X } from 'lucide-react';
import { books, BOOK_CATEGORIES } from '../data/books';
import { BookCategory } from '../types';
import { BookCard } from '../components/BookCard';
import { EmptyState } from '../components/EmptyState';
import { LoadingState } from '../components/LoadingState';
import { FilterPanel, PriceRange } from '../components/FilterPanel';

type SortKey = 'popular' | 'newest' | 'price-asc' | 'price-desc' | 'rating';
const PAGE_SIZE = 12;

export const CatalogPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCat = searchParams.get('category');

  const [query, setQuery] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState<BookCategory | 'All'>(
    BOOK_CATEGORIES.includes(urlCat as BookCategory) ? (urlCat as BookCategory) : 'All'
  );
  const [priceRange, setPriceRange] = useState<PriceRange>('all');
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortKey>('popular');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sheetOpen, setSheetOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const sp = searchParams.get('search');
    if (sp !== null) setQuery(sp);
  }, [searchParams]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [query, selectedCategory, priceRange, minRating, inStockOnly, sortBy]);

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books
      .filter((book) => {
        if (q) {
          const match =
            book.title.toLowerCase().includes(q) ||
            book.authorName.toLowerCase().includes(q) ||
            book.category.toLowerCase().includes(q) ||
            book.tags.some((t) => t.toLowerCase().includes(q));
          if (!match) return false;
        }
        if (selectedCategory !== 'All' && book.category !== selectedCategory) return false;
        if (priceRange === 'under15' && book.price >= 15) return false;
        if (priceRange === '15to22' && (book.price < 15 || book.price > 22)) return false;
        if (priceRange === 'over22' && book.price <= 22) return false;
        if (minRating > 0 && book.rating < minRating) return false;
        if (inStockOnly && !book.inStock) return false;
        return true;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case 'newest':
            return b.publicationYear - a.publicationYear || b.reviewCount - a.reviewCount;
          case 'price-asc':
            return a.price - b.price;
          case 'price-desc':
            return b.price - a.price;
          case 'rating':
            return b.rating - a.rating || b.reviewCount - a.reviewCount;
          default:
            return (
              (a.bestsellerRank || 99) - (b.bestsellerRank || 99) || b.reviewCount - a.reviewCount
            );
        }
      });
  }, [query, selectedCategory, priceRange, minRating, inStockOnly, sortBy]);

  const visibleBooks = filteredBooks.slice(0, visibleCount);
  const activeFilterCount =
    (selectedCategory !== 'All' ? 1 : 0) +
    (priceRange !== 'all' ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    (inStockOnly ? 1 : 0);

  const resetFilters = () => {
    setQuery('');
    setSelectedCategory('All');
    setPriceRange('all');
    setMinRating(0);
    setInStockOnly(false);
    setSortBy('popular');
    setSearchParams({});
  };

  const filterPanel = (
    <FilterPanel
      selectedCategory={selectedCategory}
      onCategoryChange={setSelectedCategory}
      priceRange={priceRange}
      onPriceRangeChange={setPriceRange}
      minRating={minRating}
      onMinRatingChange={setMinRating}
      inStockOnly={inStockOnly}
      onInStockChange={setInStockOnly}
      onReset={resetFilters}
      resultCount={filteredBooks.length}
    />
  );

  return (
    <div className="min-h-screen pb-24">
      <section className="border-b border-[#24211F]/8 bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#F07862]">
            Complete Library
          </p>
          <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h1 className="font-serif text-4xl font-semibold text-[#24211F] sm:text-5xl">
                Curated Book Catalog
              </h1>
              <p className="mt-2 max-w-xl font-sans text-sm text-[#24211F]/68 sm:text-base">
                Browse {books.length} fictional sample editions across eleven genres — refine by
                genre, price, rating, and availability.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1380px] px-5 pt-8 sm:px-8 lg:px-10">
        {/* Genre pill strip (mobile + desktop quick access) */}
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-3">
          {(['All', ...BOOK_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 rounded-full border px-4 py-2 font-sans text-xs font-medium transition-all ${
                  active
                    ? 'border-[#24211F] bg-[#24211F] text-[#FAF7F0]'
                    : 'border-[#24211F]/14 bg-white text-[#24211F]/78 hover:border-[#24211F]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Toolbar */}
        <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-[#24211F]/10 bg-white p-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#24211F]/40" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, author, or tag…"
              aria-label="Search books"
              className="w-full rounded-xl bg-[#FAF7F0] py-2.5 pl-10 pr-8 font-sans text-sm text-[#24211F] placeholder-[#24211F]/45 focus:outline-none focus:ring-1 focus:ring-[#254D3D]"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#24211F]/45 hover:bg-[#24211F]/8"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setSheetOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#24211F]/14 bg-white px-4 py-2.5 font-sans text-xs font-semibold text-[#24211F] lg:hidden"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Filters
              {activeFilterCount > 0 && (
                <span className="rounded-full bg-[#E9B94F] px-1.5 py-0.5 text-[10px] font-bold text-[#24211F]">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              aria-label="Sort books"
              className="rounded-xl border border-[#24211F]/14 bg-white px-3.5 py-2.5 font-sans text-xs font-semibold text-[#24211F] focus:border-[#254D3D] focus:outline-none"
            >
              <option value="popular">Sort: Popularity</option>
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>

            <div className="hidden items-center rounded-xl border border-[#24211F]/14 bg-[#FAF7F0] p-1 sm:flex">
              <button
                onClick={() => setViewMode('grid')}
                className={`rounded-lg p-1.5 transition-colors ${
                  viewMode === 'grid' ? 'bg-white text-[#24211F] shadow-xs' : 'text-[#24211F]/50 hover:text-[#24211F]'
                }`}
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`rounded-lg p-1.5 transition-colors ${
                  viewMode === 'list' ? 'bg-white text-[#24211F] shadow-xs' : 'text-[#24211F]/50 hover:text-[#24211F]'
                }`}
                aria-label="List view"
                aria-pressed={viewMode === 'list'}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          {/* Desktop sidebar */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28">{filterPanel}</div>
          </aside>

          <div className="min-w-0 lg:col-span-9">
            <p className="mb-6 font-sans text-sm font-medium text-[#254D3D]">
              Showing {Math.min(visibleCount, filteredBooks.length)} of {filteredBooks.length} titles
            </p>

            {loading ? (
              <LoadingState count={8} />
            ) : filteredBooks.length === 0 ? (
              <EmptyState
                title="No matching titles found"
                description="Try loosening a filter or exploring another genre across our curated shelf."
                actionLabel="Reset Filters"
                onAction={resetFilters}
              />
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 xl:grid-cols-3">
                {visibleBooks.map((book) => (
                  <BookCard key={book.id} book={book} view="grid" />
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-5">
                {visibleBooks.map((book) => (
                  <BookCard key={book.id} book={book} view="list" />
                ))}
              </div>
            )}

            {!loading && visibleCount < filteredBooks.length && (
              <div className="mt-14 text-center">
                <button
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className="rounded-full border border-[#24211F] bg-white px-8 py-3.5 font-sans text-sm font-semibold text-[#24211F] transition-colors hover:bg-[#24211F] hover:text-white"
                >
                  Load more books ({filteredBooks.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter bottom sheet */}
      <AnimatePresence>
        {sheetOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSheetOpen(false)}
              className="fixed inset-0 z-50 bg-[#24211F]/45 backdrop-blur-xs lg:hidden"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 280 }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.4 }}
              onDragEnd={(_, info) => {
                if (info.offset.y > 120) setSheetOpen(false);
              }}
              className="fixed inset-x-0 bottom-0 z-50 flex max-h-[85vh] flex-col rounded-t-[28px] bg-[#FAF7F0] shadow-2xl lg:hidden"
              role="dialog"
              aria-label="Filter books"
            >
              <div className="flex justify-center pt-3">
                <span className="h-1.5 w-12 rounded-full bg-[#24211F]/20" />
              </div>
              <div className="flex items-center justify-between px-6 pb-2 pt-3">
                <h2 className="font-serif text-xl font-semibold text-[#24211F]">Filter & Refine</h2>
                <button
                  onClick={() => setSheetOpen(false)}
                  className="rounded-full p-2 hover:bg-[#24211F]/8"
                  aria-label="Close filters"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 pb-4">{filterPanel}</div>
              <div className="border-t border-[#24211F]/10 bg-white px-5 py-4">
                <button
                  onClick={() => setSheetOpen(false)}
                  className="w-full rounded-full bg-[#24211F] py-3.5 font-sans text-sm font-semibold text-white"
                >
                  Show {filteredBooks.length} titles
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
