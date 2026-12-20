import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Plus, Star, Eye } from 'lucide-react';
import { Book } from '../types';
import { useStore } from '../context/StoreContext';
import { BookCoverArt } from './BookCoverArt';

interface BookCardProps {
  book: Book;
  view?: 'grid' | 'list';
  showRank?: boolean;
}

export const BookCard: React.FC<BookCardProps> = ({
  book,
  view = 'grid',
  showRank = false,
}) => {
  const { addToCart, toggleWishlist, isInWishlist, setQuickViewBook } = useStore();
  const wishlisted = isInWishlist(book.id);
  const discountPct =
    book.originalPrice && book.originalPrice > book.price
      ? Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100)
      : 0;

  if (view === 'list') {
    return (
      <div className="group flex flex-col gap-5 rounded-3xl border border-[#24211F]/8 bg-white p-4 transition-all duration-300 hover:border-[#24211F]/18 hover:shadow-[0_18px_40px_-20px_rgba(36,33,31,0.16)] sm:flex-row sm:items-center sm:p-5">
        <Link
          to={`/books/${book.slug}`}
          className="w-28 shrink-0 transition-transform duration-500 ease-out group-hover:-translate-y-1 sm:w-32"
        >
          <BookCoverArt book={book} size="sm" />
        </Link>

        <div className="flex flex-1 flex-col justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#254D3D]">
                {book.category}
              </span>
              {book.bestseller && (
                <span className="rounded-full bg-[#E9B94F]/35 px-2 py-0.5 font-sans text-[10px] font-semibold text-[#24211F]">
                  Bestseller #{book.bestsellerRank}
                </span>
              )}
              {discountPct > 0 && (
                <span className="rounded-full bg-[#F07862] px-2 py-0.5 font-sans text-[10px] font-semibold text-white">
                  −{discountPct}%
                </span>
              )}
              {!book.inStock && (
                <span className="rounded-full bg-[#F3DAD6] px-2 py-0.5 font-sans text-[10px] font-semibold text-[#F07862]">
                  Out of stock
                </span>
              )}
            </div>

            <Link to={`/books/${book.slug}`}>
              <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#24211F] transition-colors group-hover:text-[#254D3D]">
                {book.title}
              </h3>
            </Link>
            <Link
              to={`/authors/${book.authorId}`}
              className="font-sans text-sm text-[#24211F]/65 hover:text-[#24211F]"
            >
              {book.authorName}
            </Link>
            <p className="mt-2 line-clamp-2 max-w-2xl font-sans text-sm leading-relaxed text-[#24211F]/70">
              {book.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#24211F]/8 pt-3.5">
            <div className="flex items-center gap-4">
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-xl font-bold text-[#24211F]">
                  ${book.price.toFixed(2)}
                </span>
                {book.originalPrice && (
                  <span className="font-sans text-xs text-[#24211F]/45 line-through">
                    ${book.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1 font-sans text-xs">
                <Star className="h-3.5 w-3.5 fill-[#E9B94F] text-[#E9B94F]" />
                <span className="font-semibold text-[#24211F]">{book.rating}</span>
                <span className="text-[#24211F]/45">({book.reviewCount})</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setQuickViewBook(book)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#24211F]/15 text-[#24211F]/75 transition-colors hover:border-[#24211F] hover:text-[#24211F]"
                title="Quick View"
                aria-label={`Quick view ${book.title}`}
              >
                <Eye className="h-4 w-4" />
              </button>
              <button
                onClick={() => toggleWishlist(book.id)}
                className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                  wishlisted
                    ? 'border-[#F07862] bg-[#F3DAD6] text-[#F07862]'
                    : 'border-[#24211F]/15 text-[#24211F]/75 hover:border-[#F07862] hover:text-[#F07862]'
                }`}
                aria-label={`Save ${book.title} to wishlist`}
              >
                <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
              <button
                disabled={!book.inStock}
                onClick={() => addToCart(book.id)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#24211F] px-4 py-2 font-sans text-xs font-semibold text-[#FAF7F0] transition-colors hover:bg-[#254D3D] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Plus className="h-3.5 w-3.5" />
                Quick Add
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.article
      layout
      className="group flex flex-col"
    >
      {/* Cover pedestal container */}
      <div className="relative overflow-hidden rounded-2xl bg-[#F2ECE1] px-5 pb-5 pt-7 transition-colors duration-300 group-hover:bg-[#ECE4D5] sm:px-6 sm:pb-6 sm:pt-8">
        {/* Top badges row */}
        <div className="absolute left-3 top-3 z-20 flex flex-wrap gap-1.5">
          {showRank && book.bestsellerRank && (
            <span className="rounded-full bg-[#24211F] px-2.5 py-0.5 font-serif text-[11px] font-semibold text-[#E9B94F]">
              #{book.bestsellerRank}
            </span>
          )}
          {book.bestseller && !showRank && (
            <span className="rounded-full bg-[#E9B94F] px-2.5 py-0.5 font-sans text-[10px] font-bold uppercase tracking-[0.06em] text-[#24211F]">
              Bestseller
            </span>
          )}
          {!book.bestseller && book.newArrival && (
            <span className="rounded-full bg-[#254D3D] px-2.5 py-0.5 font-sans text-[10px] font-bold uppercase tracking-[0.06em] text-[#FAF7F0]">
              New
            </span>
          )}
          {discountPct > 0 && (
            <span className="rounded-full bg-[#F07862] px-2 py-0.5 font-sans text-[10px] font-bold text-white">
              −{discountPct}%
            </span>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(book.id);
          }}
          className={`absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-xs backdrop-blur-xs transition-all duration-200 hover:scale-105 ${
            wishlisted
              ? 'text-[#F07862]'
              : 'text-[#24211F]/65 hover:text-[#F07862]'
          }`}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Centered floating hardcover */}
        <Link
          to={`/books/${book.slug}`}
          className="relative mx-auto block w-[78%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 group-hover:scale-[1.02]"
        >
          <BookCoverArt book={book} size="md" />
        </Link>

        {/* Hover Quick View pill */}
        <button
          onClick={(e) => {
            e.preventDefault();
            setQuickViewBook(book);
          }}
          className="absolute bottom-3 left-1/2 z-20 inline-flex -translate-x-1/2 translate-y-2 items-center gap-1 rounded-full bg-white/95 px-3 py-1 font-sans text-[11px] font-semibold text-[#24211F] opacity-0 shadow-md transition-all duration-250 group-hover:translate-y-0 group-hover:opacity-100"
        >
          <Eye className="h-3 w-3" />
          Quick View
        </button>
      </div>

      {/* Book Info */}
      <div className="mt-3.5 flex flex-1 flex-col justify-between px-0.5">
        <div>
          <div className="flex items-center justify-between gap-2 font-sans text-[11px] text-[#24211F]/55">
            <span className="truncate uppercase tracking-[0.08em]">{book.category}</span>
            <span className="flex shrink-0 items-center gap-1 font-medium text-[#24211F]">
              <Star className="h-3 w-3 fill-[#E9B94F] text-[#E9B94F]" />
              {book.rating}
            </span>
          </div>

          <Link to={`/books/${book.slug}`}>
            <h3 className="mt-1 line-clamp-1 font-serif text-[17px] font-semibold leading-snug text-[#24211F] transition-colors group-hover:text-[#254D3D]">
              {book.title}
            </h3>
          </Link>
          <p className="truncate font-sans text-xs text-[#24211F]/65">{book.authorName}</p>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 pt-1">
          <div className="flex items-baseline gap-1.5">
            <span className="font-sans text-[15px] font-bold text-[#24211F]">
              ${book.price.toFixed(2)}
            </span>
            {book.originalPrice && (
              <span className="font-sans text-xs text-[#24211F]/40 line-through">
                ${book.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <button
            disabled={!book.inStock}
            onClick={() => addToCart(book.id)}
            className="inline-flex items-center gap-1 rounded-full border border-[#24211F]/16 bg-white px-3 py-1.5 font-sans text-[11px] font-semibold text-[#24211F] transition-all duration-200 hover:border-[#24211F] hover:bg-[#24211F] hover:text-[#FAF7F0] disabled:cursor-not-allowed disabled:opacity-45"
          >
            {book.inStock ? (
              <>
                <Plus className="h-3 w-3" />
                Add
              </>
            ) : (
              'Waitlist'
            )}
          </button>
        </div>
      </div>
    </motion.article>
  );
};
