import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Star,
  Heart,
  ShoppingBag,
  Minus,
  Plus,
  Truck,
  RotateCcw,
  ShieldCheck,
  ArrowLeft,
  Check,
  BookOpen,
} from 'lucide-react';
import { books, getBookBySlug } from '../data/books';
import { getAuthorById } from '../data/authors';
import { BookFormat } from '../types';
import { useStore, getFormatPrice } from '../context/StoreContext';
import { BookCoverArt } from '../components/BookCoverArt';
import { BookCard } from '../components/BookCard';
import { ReviewCard } from '../components/ReviewCard';
import { EmptyState } from '../components/EmptyState';
import { RecentlyViewed } from '../components/RecentlyViewed';

export const BookDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const book = slug ? getBookBySlug(slug) : undefined;
  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
    reviews,
    addReview,
  } = useStore();

  const [selectedFormat, setSelectedFormat] = useState<BookFormat>(
    book?.formats[0] || 'Hardcover'
  );
  const [quantity, setQuantity] = useState(1);
  const [activeGallery, setActiveGallery] = useState<'front' | 'spread' | 'spine'>('front');
  const [reviewSort, setReviewSort] = useState<'newest' | 'highest'>('newest');

  // Review form state
  const [revName, setRevName] = useState('');
  const [revLocation, setRevLocation] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revTitle, setRevTitle] = useState('');
  const [revComment, setRevComment] = useState('');

  if (!book) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-24">
        <EmptyState
          title="Book not found"
          description="We could not locate that edition on our shelves."
          actionLabel="Return to Catalog"
          actionTo="/books"
        />
      </div>
    );
  }

  const author = getAuthorById(book.authorId);
  const wishlisted = isInWishlist(book.id);
  const currentFormat = book.formats.includes(selectedFormat)
    ? selectedFormat
    : book.formats[0];
  const price = getFormatPrice(book, currentFormat);
  const discountPct =
    book.originalPrice && book.originalPrice > price
      ? Math.round(((book.originalPrice - price) / book.originalPrice) * 100)
      : 0;

  const bookReviews = useMemo(() => {
    const filtered = reviews.filter((r) => r.bookId === book.id);
    if (reviewSort === 'highest') {
      return [...filtered].sort((a, b) => b.rating - a.rating);
    }
    return [...filtered].sort((a, b) => b.date.localeCompare(a.date));
  }, [reviews, book.id, reviewSort]);

  const relatedBooks = useMemo(() => {
    return books
      .filter((b) => b.id !== book.id && (b.category === book.category || b.authorId === book.authorId))
      .slice(0, 4);
  }, [book]);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName.trim() || !revTitle.trim() || !revComment.trim()) return;
    addReview({
      bookId: book.id,
      reviewerName: revName.trim(),
      reviewerLocation: revLocation.trim() || 'Reader',
      rating: revRating,
      title: revTitle.trim(),
      comment: `${revComment.trim()} (Demo review)`,
    });
    setRevName('');
    setRevLocation('');
    setRevRating(5);
    setRevTitle('');
    setRevComment('');
  };

  return (
    <div className="pb-24">
      {/* Breadcrumb */}
      <div className="border-b border-[#24211F]/8 bg-white py-4">
        <div className="mx-auto flex max-w-[1380px] items-center gap-2 px-5 font-sans text-xs text-[#24211F]/60 sm:px-8 lg:px-10">
          <Link to="/books" className="inline-flex items-center gap-1 hover:text-[#24211F]">
            <ArrowLeft className="h-3.5 w-3.5" />
            Catalog
          </Link>
          <span>/</span>
          <Link
            to={`/books?category=${encodeURIComponent(book.category)}`}
            className="hover:text-[#24211F]"
          >
            {book.category}
          </Link>
          <span>/</span>
          <span className="truncate font-medium text-[#24211F]">{book.title}</span>
        </div>
      </div>

      {/* Main Two-Column Product Section */}
      <section className="mx-auto max-w-[1380px] px-5 pt-10 sm:px-8 lg:px-10 lg:pt-14">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Gallery */}
          <div className="lg:col-span-5">
            <div
              className="flex aspect-[4/5] items-center justify-center rounded-3xl p-10 sm:p-14"
              style={{ backgroundColor: `${book.palette.bg}14` }}
            >
              {activeGallery === 'front' && (
                <div className="w-[78%] max-w-[290px]">
                  <BookCoverArt book={book} size="xl" />
                </div>
              )}

              {activeGallery === 'spread' && (
                <div className="flex w-full max-w-md overflow-hidden rounded-lg border border-[#24211F]/15 bg-[#FAF7F0] shadow-2xl">
                  <div className="flex-1 border-r border-[#24211F]/10 p-6 font-serif text-xs leading-relaxed text-[#24211F]/75">
                    <p className="mb-3 font-sans text-[9px] uppercase tracking-[0.18em] text-[#24211F]/45">
                      {book.authorName}
                    </p>
                    <p className="italic">{book.excerpt}</p>
                  </div>
                  <div className="flex-1 bg-[#F5F0E6] p-6 font-serif text-[11px] leading-relaxed text-[#24211F]/70">
                    <p className="mb-2 text-center font-sans text-[9px] uppercase tracking-[0.2em]">
                      Chapter I
                    </p>
                    <p>{book.description.slice(0, 175)}…</p>
                  </div>
                </div>
              )}

              {activeGallery === 'spine' && (
                <div className="flex items-end gap-4">
                  <div
                    className="flex h-72 w-16 flex-col items-center justify-between rounded-md py-5 text-center shadow-2xl linen-texture"
                    style={{ backgroundColor: book.palette.bg, color: book.palette.text }}
                  >
                    <span className="font-sans text-[9px] uppercase tracking-[0.2em] [writing-mode:vertical-rl]">
                      {book.authorName}
                    </span>
                    <span className="font-serif text-sm font-semibold tracking-wider [writing-mode:vertical-rl]">
                      {book.title}
                    </span>
                    <BookOpen className="h-4 w-4 opacity-70" />
                  </div>
                  <div className="w-40 opacity-90">
                    <BookCoverArt book={book} size="sm" />
                  </div>
                </div>
              )}
            </div>

            {/* Thumbnail tabs */}
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { id: 'front', label: 'Front Cover' },
                { id: 'spread', label: 'Inside Excerpt' },
                { id: 'spine', label: 'Cloth Spine' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveGallery(tab.id as any)}
                  className={`rounded-xl border px-3 py-2.5 font-sans text-xs font-semibold transition-all ${
                    activeGallery === tab.id
                      ? 'border-[#24211F] bg-[#24211F] text-white'
                      : 'border-[#24211F]/12 bg-white text-[#24211F]/75 hover:border-[#24211F]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right Product Info */}
          <div className="flex flex-col lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#254D3D]/10 px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#254D3D]">
                {book.category}
              </span>
              {book.bestseller && (
                <span className="rounded-full bg-[#E9B94F]/40 px-3 py-1 font-sans text-[11px] font-semibold text-[#24211F]">
                  Bestseller #{book.bestsellerRank}
                </span>
              )}
              {discountPct > 0 && (
                <span className="rounded-full bg-[#F07862] px-3 py-1 font-sans text-[11px] font-semibold text-white">
                  Save {discountPct}%
                </span>
              )}
            </div>

            <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#24211F] sm:text-5xl">
              {book.title}
            </h1>
            {book.subtitle && (
              <p className="mt-1.5 font-serif text-xl italic text-[#24211F]/65">
                {book.subtitle}
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-4">
              {author && (
                <Link
                  to={`/authors/${author.slug}`}
                  className="flex items-center gap-2.5 group"
                >
                  <img
                    src={author.portraitUrl}
                    alt={author.name}
                    className="h-8 w-8 rounded-full object-cover"
                  />
                  <span className="font-sans text-sm font-medium text-[#24211F] group-hover:text-[#254D3D] group-hover:underline">
                    {author.name}
                  </span>
                </Link>
              )}
              <div className="h-4 w-[1px] bg-[#24211F]/15" />
              <div className="flex items-center gap-1.5 font-sans text-sm">
                <div className="flex items-center gap-0.5 text-[#E9B94F]">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.round(book.rating) ? 'fill-current' : 'text-[#24211F]/15'
                      }`}
                    />
                  ))}
                </div>
                <span className="font-semibold text-[#24211F]">{book.rating}</span>
                <a href="#reviews" className="text-[#24211F]/55 hover:underline">
                  ({book.reviewCount + bookReviews.filter((r) => r.isUserSubmitted).length} reviews)
                </a>
              </div>
            </div>

            {/* Price */}
            <div className="mt-7 flex items-baseline gap-3">
              <span className="font-serif text-4xl font-bold text-[#24211F]">
                ${price.toFixed(2)}
              </span>
              {book.originalPrice && (
                <span className="font-sans text-lg text-[#24211F]/40 line-through">
                  ${book.originalPrice.toFixed(2)}
                </span>
              )}
              {!book.inStock && (
                <span className="rounded-full bg-[#F3DAD6] px-3 py-1 font-sans text-xs font-semibold text-[#F07862]">
                  Out of stock
                </span>
              )}
            </div>

            <p className="mt-6 font-sans text-base leading-relaxed text-[#24211F]/78">
              {book.description}
            </p>

            {/* Format Picker */}
            <div className="mt-8">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#24211F]/55">
                Choose Edition Format
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {book.formats.map((format) => {
                  const active = currentFormat === format;
                  const fPrice = getFormatPrice(book, format);
                  return (
                    <button
                      key={format}
                      onClick={() => setSelectedFormat(format)}
                      className={`flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-left transition-all ${
                        active
                          ? 'border-[#24211F] bg-[#24211F] text-[#FAF7F0]'
                          : 'border-[#24211F]/14 bg-white text-[#24211F] hover:border-[#24211F]'
                      }`}
                    >
                      <div>
                        <p className="flex items-center gap-1 font-sans text-xs font-semibold">
                          {active && <Check className="h-3 w-3 text-[#E9B94F]" />}
                          {format}
                        </p>
                        <p className={`font-sans text-[11px] ${active ? 'text-white/75' : 'text-[#24211F]/55'}`}>
                          ${fPrice.toFixed(2)}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-full border border-[#24211F]/16 bg-white px-2 py-1">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-2 text-[#24211F]/70 hover:text-[#24211F]"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-[32px] text-center font-sans text-sm font-semibold">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  className="p-2 text-[#24211F]/70 hover:text-[#24211F]"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                disabled={!book.inStock}
                onClick={() => addToCart(book.id, currentFormat, quantity, true)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#24211F] px-8 py-4 font-sans text-sm font-semibold text-[#FAF7F0] shadow-md transition-colors hover:bg-[#254D3D] disabled:cursor-not-allowed disabled:opacity-45 sm:min-w-[210px]"
              >
                <ShoppingBag className="h-4 w-4" />
                {book.inStock ? 'Add to Bag' : 'Out of Stock'}
              </button>

              <button
                onClick={() => toggleWishlist(book.id)}
                className={`flex h-13 w-13 items-center justify-center rounded-full border transition-colors ${
                  wishlisted
                    ? 'border-[#F07862] bg-[#F3DAD6] text-[#F07862]'
                    : 'border-[#24211F]/16 bg-white text-[#24211F] hover:border-[#F07862] hover:text-[#F07862]'
                }`}
                aria-label="Add to wishlist"
              >
                <Heart className={`h-5 w-5 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Shipping assurances */}
            <div className="mt-8 grid gap-3 rounded-2xl border border-[#24211F]/8 bg-white p-5 sm:grid-cols-3">
              <div className="flex items-start gap-2.5 font-sans text-xs">
                <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#254D3D]" />
                <div>
                  <p className="font-semibold text-[#24211F]">Free shipping $55+</p>
                  <p className="text-[#24211F]/55">Eco tissue wrapping</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 font-sans text-xs">
                <RotateCcw className="mt-0.5 h-4 w-4 shrink-0 text-[#254D3D]" />
                <div>
                  <p className="font-semibold text-[#24211F]">30-day returns</p>
                  <p className="text-[#24211F]/55">Unread editions (demo)</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 font-sans text-xs">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#254D3D]" />
                <div>
                  <p className="font-semibold text-[#24211F]">Direct from press</p>
                  <p className="text-[#24211F]/55">Curated stock guarantee</p>
                </div>
              </div>
            </div>

            {/* Edition Specification Grid */}
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#24211F]/10 pt-6 font-sans text-sm sm:grid-cols-3">
              {[
                { label: 'Genre', value: book.category },
                { label: 'Language', value: book.language },
                { label: 'Publisher', value: book.publisher },
                { label: 'Publication Year', value: book.publicationYear },
                { label: 'Page Count', value: `${book.pages} pages` },
                { label: 'ISBN', value: book.isbn },
              ].map((spec) => (
                <div key={spec.label}>
                  <p className="text-xs uppercase tracking-[0.12em] text-[#24211F]/45">
                    {spec.label}
                  </p>
                  <p className="mt-0.5 font-medium text-[#24211F]">{spec.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Book Reviews Section */}
      <section
        id="reviews"
        className="mx-auto mt-20 max-w-[1380px] border-t border-[#24211F]/10 px-5 pt-16 sm:px-8 lg:px-10"
      >
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Rating Distribution + Form */}
          <div className="lg:col-span-4">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#254D3D]">
              Reader Reviews (Demo)
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#24211F]">
              {book.rating} out of 5
            </h2>
            <p className="mt-1 font-sans text-xs text-[#24211F]/55">
              Based on {book.reviewCount} sample reviews · Clearly illustrative demonstration content.
            </p>

            {/* Rating bars */}
            <div className="mt-6 flex flex-col gap-2 font-sans text-xs">
              {[
                { stars: 5, pct: 82 },
                { stars: 4, pct: 13 },
                { stars: 3, pct: 4 },
                { stars: 2, pct: 1 },
                { stars: 1, pct: 0 },
              ].map((row) => (
                <div key={row.stars} className="flex items-center gap-3">
                  <span className="w-10 text-[#24211F]/70">{row.stars} star</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#24211F]/10">
                    <div
                      className="h-full rounded-full bg-[#E9B94F]"
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                  <span className="w-8 text-right text-[#24211F]/60">{row.pct}%</span>
                </div>
              ))}
            </div>

            {/* Write a Review Form */}
            <form
              onSubmit={handleReviewSubmit}
              className="mt-8 rounded-3xl border border-[#24211F]/10 bg-white p-6"
            >
              <h3 className="font-serif text-xl font-semibold text-[#24211F]">
                Write a Review
              </h3>
              <p className="mt-1 font-sans text-xs text-[#24211F]/55">
                Saved locally to your browser storage.
              </p>

              <div className="mt-4 flex flex-col gap-3">
                <div>
                  <label className="font-sans text-xs font-medium text-[#24211F]/75">
                    Your Rating
                  </label>
                  <div className="mt-1 flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setRevRating(star)}
                        className="p-0.5"
                      >
                        <Star
                          className={`h-5 w-5 ${
                            star <= revRating
                              ? 'fill-[#E9B94F] text-[#E9B94F]'
                              : 'text-[#24211F]/20'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  required
                  type="text"
                  value={revName}
                  onChange={(e) => setRevName(e.target.value)}
                  placeholder="Your name"
                  className="rounded-xl border border-[#24211F]/14 bg-[#FAF7F0] px-4 py-2.5 font-sans text-sm focus:border-[#254D3D] focus:outline-none"
                />
                <input
                  type="text"
                  value={revLocation}
                  onChange={(e) => setRevLocation(e.target.value)}
                  placeholder="City (optional)"
                  className="rounded-xl border border-[#24211F]/14 bg-[#FAF7F0] px-4 py-2.5 font-sans text-sm focus:border-[#254D3D] focus:outline-none"
                />
                <input
                  required
                  type="text"
                  value={revTitle}
                  onChange={(e) => setRevTitle(e.target.value)}
                  placeholder="Headline"
                  className="rounded-xl border border-[#24211F]/14 bg-[#FAF7F0] px-4 py-2.5 font-sans text-sm focus:border-[#254D3D] focus:outline-none"
                />
                <textarea
                  required
                  rows={3}
                  value={revComment}
                  onChange={(e) => setRevComment(e.target.value)}
                  placeholder="Share what stayed with you…"
                  className="rounded-xl border border-[#24211F]/14 bg-[#FAF7F0] px-4 py-2.5 font-sans text-sm focus:border-[#254D3D] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#24211F] px-5 py-3 font-sans text-xs font-semibold text-white transition-colors hover:bg-[#254D3D]"
                >
                  Submit Demo Review
                </button>
              </div>
            </form>
          </div>

          {/* Review Cards */}
          <div className="lg:col-span-8">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="font-serif text-2xl font-semibold text-[#24211F]">
                Community Notes ({bookReviews.length})
              </h3>
              <select
                value={reviewSort}
                onChange={(e) => setReviewSort(e.target.value as any)}
                className="rounded-full border border-[#24211F]/14 bg-white px-4 py-1.5 font-sans text-xs font-medium"
              >
                <option value="newest">Sort: Newest</option>
                <option value="highest">Sort: Highest Rating</option>
              </select>
            </div>

            {bookReviews.length === 0 ? (
              <div className="rounded-2xl border border-[#24211F]/8 bg-white p-10 text-center font-sans text-sm text-[#24211F]/65">
                Be the first reader to leave a note for <strong>{book.title}</strong>!
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {bookReviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <RecentlyViewed currentId={book.id} />

      {/* Related Books */}
      <section className="mx-auto mt-20 max-w-[1380px] border-t border-[#24211F]/10 px-5 pt-16 sm:px-8 lg:px-10">
        <div className="flex items-end justify-between">
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#F07862]">
              Pairings
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#24211F]">
              Readers also lingered on
            </h2>
          </div>
          <Link to="/books" className="font-sans text-sm font-semibold text-[#254D3D] hover:underline">
            Browse all →
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {relatedBooks.map((rel) => (
            <BookCard key={rel.id} book={rel} />
          ))}
        </div>
      </section>
    </div>
  );
};
