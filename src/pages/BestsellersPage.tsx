import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Plus, Award, Heart } from 'lucide-react';
import { getBestsellers } from '../data/books';
import { useStore } from '../context/StoreContext';
import { BookCoverArt } from '../components/BookCoverArt';

export const BestsellersPage: React.FC = () => {
  const top20 = getBestsellers(20);
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  return (
    <div className="pb-24">
      <section className="border-b border-[#24211F]/8 bg-[#254D3D] py-16 text-[#FAF7F0] lg:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E9B94F]/40 bg-[#E9B94F]/12 px-4 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E9B94F]">
            <Award className="h-3.5 w-3.5" />
            The BOOKORA Top 20
          </span>
          <h1 className="mt-4 font-serif text-4xl font-semibold sm:text-5xl lg:text-6xl">
            Bestsellers List
          </h1>
          <p className="mt-3 max-w-2xl font-sans text-base text-[#FAF7F0]/78">
            Our twenty most beloved editions, ranked by reader notes, community saves, and
            independent bookseller praise. (Illustrative demonstration ranking.)
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 pt-12 sm:px-8 lg:px-10">
        <div className="flex flex-col divide-y divide-[#24211F]/10 rounded-3xl border border-[#24211F]/10 bg-white">
          {top20.map((book, index) => {
            const rank = book.bestsellerRank || index + 1;
            const saved = isInWishlist(book.id);

            return (
              <article
                key={book.id}
                className="group flex flex-col gap-5 p-6 transition-colors hover:bg-[#FAF7F0]/60 sm:flex-row sm:items-center sm:p-7"
              >
                {/* Big editorial rank number */}
                <div className="flex items-center gap-5 sm:w-44 sm:shrink-0">
                  <span
                    className={`w-12 text-center font-serif text-4xl font-bold leading-none sm:text-5xl ${
                      rank <= 3 ? 'text-[#F07862]' : 'text-[#24211F]/22'
                    }`}
                  >
                    {String(rank).padStart(2, '0')}
                  </span>

                  <Link
                    to={`/books/${book.slug}`}
                    className="w-20 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 sm:w-22"
                  >
                    <BookCoverArt book={book} size="xs" />
                  </Link>
                </div>

                {/* Metadata */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 font-sans text-[11px]">
                    <span className="font-semibold uppercase tracking-[0.12em] text-[#254D3D]">
                      {book.category}
                    </span>
                    <span className="flex items-center gap-1 text-[#24211F]">
                      <Star className="h-3 w-3 fill-[#E9B94F] text-[#E9B94F]" />
                      {book.rating}
                    </span>
                    <span className="text-[#24211F]/45">({book.reviewCount} reviews)</span>
                  </div>

                  <Link to={`/books/${book.slug}`}>
                    <h2 className="mt-1 font-serif text-2xl font-semibold text-[#24211F] transition-colors group-hover:text-[#254D3D]">
                      {book.title}
                    </h2>
                  </Link>
                  <p className="font-sans text-sm text-[#24211F]/65">{book.authorName}</p>
                  <p className="mt-2 line-clamp-2 max-w-xl font-sans text-sm text-[#24211F]/70">
                    {book.description}
                  </p>
                </div>

                {/* Price & Actions */}
                <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-2xl font-bold text-[#24211F]">
                      ${book.price.toFixed(2)}
                    </span>
                    {book.originalPrice && (
                      <span className="font-sans text-xs text-[#24211F]/40 line-through">
                        ${book.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleWishlist(book.id)}
                      className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                        saved
                          ? 'border-[#F07862] bg-[#F3DAD6] text-[#F07862]'
                          : 'border-[#24211F]/15 bg-white text-[#24211F]/70 hover:border-[#F07862]'
                      }`}
                      aria-label="Toggle wishlist"
                    >
                      <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      disabled={!book.inStock}
                      onClick={() => addToCart(book.id)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#24211F] px-5 py-2.5 font-sans text-xs font-semibold text-white transition-colors hover:bg-[#254D3D] disabled:opacity-45"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add to Bag
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
