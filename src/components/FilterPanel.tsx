import React from 'react';
import { RotateCcw, Check } from 'lucide-react';
import { books, BOOK_CATEGORIES } from '../data/books';
import { BookCategory } from '../types';

export type PriceRange = 'all' | 'under15' | '15to22' | 'over22';

interface FilterPanelProps {
  selectedCategory: BookCategory | 'All';
  onCategoryChange: (c: BookCategory | 'All') => void;
  priceRange: PriceRange;
  onPriceRangeChange: (p: PriceRange) => void;
  minRating: number;
  onMinRatingChange: (n: number) => void;
  inStockOnly: boolean;
  onInStockChange: (b: boolean) => void;
  onReset: () => void;
  resultCount: number;
}

const PRICE_OPTIONS: { id: PriceRange; label: string }[] = [
  { id: 'all', label: 'All prices' },
  { id: 'under15', label: 'Under $15' },
  { id: '15to22', label: '$15 – $22' },
  { id: 'over22', label: '$22 and up' },
];

const RATING_OPTIONS = [
  { value: 0, label: 'Any rating' },
  { value: 4.6, label: '4.6 & up' },
  { value: 4.8, label: '4.8 & up' },
];

const Heading: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h4 className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#24211F]/50">
    {children}
  </h4>
);

export const FilterPanel: React.FC<FilterPanelProps> = ({
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  minRating,
  onMinRatingChange,
  inStockOnly,
  onInStockChange,
  onReset,
  resultCount,
}) => {
  const countFor = (cat: BookCategory | 'All') =>
    cat === 'All' ? books.length : books.filter((b) => b.category === cat).length;

  return (
    <div className="flex flex-col gap-7 rounded-3xl border border-[#24211F]/10 bg-white p-6">
      <div className="flex items-center justify-between">
        <h3 className="font-serif text-xl font-semibold text-[#24211F]">Refine</h3>
        <span className="rounded-full bg-[#254D3D]/10 px-2.5 py-0.5 font-sans text-[11px] font-semibold text-[#254D3D]">
          {resultCount} titles
        </span>
      </div>

      <div className="flex flex-col gap-2.5">
        <Heading>Genre</Heading>
        <div className="flex flex-col">
          {(['All', ...BOOK_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => onCategoryChange(cat)}
                className={`flex items-center justify-between rounded-lg px-2.5 py-2 text-left font-sans text-sm transition-colors ${
                  active
                    ? 'bg-[#24211F] font-semibold text-[#FAF7F0]'
                    : 'text-[#24211F]/75 hover:bg-[#FAF7F0]'
                }`}
              >
                <span>{cat}</span>
                <span className={`text-xs ${active ? 'text-white/70' : 'text-[#24211F]/40'}`}>
                  {countFor(cat)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-2.5">
        <Heading>Price</Heading>
        <div className="flex flex-wrap gap-2">
          {PRICE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              onClick={() => onPriceRangeChange(opt.id)}
              className={`rounded-full border px-3 py-1.5 font-sans text-xs transition-colors ${
                priceRange === opt.id
                  ? 'border-[#24211F] bg-[#24211F] text-white'
                  : 'border-[#24211F]/15 text-[#24211F]/75 hover:border-[#24211F]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2.5">
        <Heading>Reader rating</Heading>
        <div className="flex flex-wrap gap-2">
          {RATING_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => onMinRatingChange(opt.value)}
              className={`rounded-full border px-3 py-1.5 font-sans text-xs transition-colors ${
                minRating === opt.value
                  ? 'border-[#24211F] bg-[#24211F] text-white'
                  : 'border-[#24211F]/15 text-[#24211F]/75 hover:border-[#24211F]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2.5">
        <Heading>Availability</Heading>
        <button
          onClick={() => onInStockChange(!inStockOnly)}
          className="flex items-center gap-3 font-sans text-sm text-[#24211F]"
          aria-pressed={inStockOnly}
        >
          <span
            className={`flex h-5 w-5 items-center justify-center rounded-md border transition-colors ${
              inStockOnly ? 'border-[#254D3D] bg-[#254D3D] text-white' : 'border-[#24211F]/25'
            }`}
          >
            {inStockOnly && <Check className="h-3.5 w-3.5" />}
          </span>
          In-stock editions only
        </button>
      </div>

      <button
        onClick={onReset}
        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#24211F]/18 px-4 py-2.5 font-sans text-xs font-semibold text-[#24211F] hover:bg-[#FAF7F0]"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Reset all filters
      </button>
    </div>
  );
};
