import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Star, Heart, ShoppingBag, ArrowUpRight, Check } from 'lucide-react';
import { useStore, getFormatPrice } from '../context/StoreContext';
import { BookFormat } from '../types';
import { BookCoverArt } from './BookCoverArt';

export const QuickViewModal: React.FC = () => {
  const {
    quickViewBook,
    setQuickViewBook,
    addToCart,
    toggleWishlist,
    isInWishlist,
  } = useStore();
  const [selectedFormat, setSelectedFormat] = useState<BookFormat>('Hardcover');

  useEffect(() => {
    if (quickViewBook) {
      setSelectedFormat(quickViewBook.formats[0] || 'Hardcover');
    }
  }, [quickViewBook]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && quickViewBook) setQuickViewBook(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [quickViewBook, setQuickViewBook]);

  if (!quickViewBook) return null;
  const saved = isInWishlist(quickViewBook.id);
  const price = getFormatPrice(quickViewBook, selectedFormat);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setQuickViewBook(null)}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#24211F]/55 p-4 backdrop-blur-sm"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 12 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative grid w-full max-w-3xl overflow-hidden rounded-3xl bg-[#FAF7F0] shadow-2xl md:grid-cols-12"
          role="dialog"
          aria-label={`Quick view: ${quickViewBook.title}`}
        >
          <button
            onClick={() => setQuickViewBook(null)}
            className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-[#24211F] shadow-sm transition-colors hover:bg-[#24211F] hover:text-white"
            aria-label="Close quick view"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Left cover showcase */}
          <div
            className="flex items-center justify-center p-8 md:col-span-5"
            style={{ backgroundColor: `${quickViewBook.palette.bg}18` }}
          >
            <div className="w-44 md:w-52">
              <BookCoverArt book={quickViewBook} size="md" />
            </div>
          </div>

          {/* Right details */}
          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#254D3D]/10 px-2.5 py-0.5 font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#254D3D]">
                  {quickViewBook.category}
                </span>
                {quickViewBook.bestseller && (
                  <span className="rounded-full bg-[#E9B94F]/35 px-2.5 py-0.5 font-sans text-[11px] font-semibold text-[#24211F]">
                    Bestseller #{quickViewBook.bestsellerRank}
                  </span>
                )}
              </div>

              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#24211F] sm:text-3xl">
                {quickViewBook.title}
              </h3>
              <p className="mt-1 font-sans text-sm text-[#24211F]/65">
                by <span className="font-medium text-[#24211F]">{quickViewBook.authorName}</span>
              </p>

              <div className="mt-3 flex items-center gap-2 font-sans text-xs">
                <div className="flex items-center gap-0.5 text-[#E9B94F]">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3.5 w-3.5 ${
                        i < Math.round(quickViewBook.rating) ? 'fill-current' : 'text-[#24211F]/15'
                      }`}
                    />
                  ))}
                </div>
                <span className="font-semibold text-[#24211F]">{quickViewBook.rating}</span>
                <span className="text-[#24211F]/50">({quickViewBook.reviewCount} reviews)</span>
              </div>

              <p className="mt-4 line-clamp-3 font-sans text-sm leading-relaxed text-[#24211F]/75">
                {quickViewBook.description}
              </p>

              {/* Format selection */}
              <div className="mt-5">
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#24211F]/55">
                  Select Format
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {quickViewBook.formats.map((format) => {
                    const active = selectedFormat === format;
                    return (
                      <button
                        key={format}
                        onClick={() => setSelectedFormat(format)}
                        className={`rounded-full border px-3.5 py-1.5 font-sans text-xs font-medium transition-all ${
                          active
                            ? 'border-[#24211F] bg-[#24211F] text-[#FAF7F0]'
                            : 'border-[#24211F]/15 bg-white text-[#24211F]/80 hover:border-[#24211F]'
                        }`}
                      >
                        {active && <Check className="mr-1 inline h-3 w-3" />}
                        {format}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Price & CTA */}
            <div className="mt-6 border-t border-[#24211F]/10 pt-5">
              <div className="flex items-baseline gap-2.5">
                <span className="font-serif text-2xl font-bold text-[#24211F]">
                  ${price.toFixed(2)}
                </span>
                {quickViewBook.originalPrice && (
                  <span className="font-sans text-sm text-[#24211F]/45 line-through">
                    ${quickViewBook.originalPrice.toFixed(2)}
                  </span>
                )}
                {!quickViewBook.inStock && (
                  <span className="ml-auto rounded-full bg-[#F3DAD6] px-2.5 py-0.5 font-sans text-xs font-semibold text-[#F07862]">
                    Out of stock
                  </span>
                )}
              </div>

              <div className="mt-4 flex items-center gap-2.5">
                <button
                  disabled={!quickViewBook.inStock}
                  onClick={() => {
                    addToCart(quickViewBook.id, selectedFormat, 1, true);
                    setQuickViewBook(null);
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#24211F] px-5 py-3 font-sans text-sm font-semibold text-[#FAF7F0] transition-colors hover:bg-[#254D3D] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <ShoppingBag className="h-4 w-4" />
                  {quickViewBook.inStock ? 'Add to Bag' : 'Out of Stock'}
                </button>
                <button
                  onClick={() => toggleWishlist(quickViewBook.id)}
                  className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
                    saved
                      ? 'border-[#F07862] bg-[#F3DAD6] text-[#F07862]'
                      : 'border-[#24211F]/15 bg-white text-[#24211F] hover:border-[#F07862] hover:text-[#F07862]'
                  }`}
                  aria-label="Toggle wishlist"
                >
                  <Heart className={`h-4.5 w-4.5 ${saved ? 'fill-current' : ''}`} />
                </button>
              </div>

              <Link
                to={`/books/${quickViewBook.slug}`}
                onClick={() => setQuickViewBook(null)}
                className="mt-3 inline-flex items-center gap-1 font-sans text-xs font-medium text-[#254D3D] hover:underline"
              >
                View full book details
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
