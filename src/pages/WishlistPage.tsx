import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getBookById } from '../data/books';
import { BookCoverArt } from '../components/BookCoverArt';
import { EmptyState } from '../components/EmptyState';

export const WishlistPage: React.FC = () => {
  const { wishlist, toggleWishlist, moveWishlistToCart, addToCart } = useStore();
  const savedBooks = wishlist
    .map((id) => getBookById(id))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  const moveAllToBag = () => {
    savedBooks.forEach((b) => {
      if (b.inStock) addToCart(b.id, b.formats[0], 1, false);
    });
  };

  return (
    <div className="min-h-[70vh] pb-24">
      <section className="border-b border-[#24211F]/8 bg-white py-14">
        <div className="mx-auto flex max-w-[1380px] flex-col justify-between gap-4 px-5 sm:flex-row sm:items-end sm:px-8 lg:px-10">
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#F07862]">
              Saved For Later
            </p>
            <h1 className="mt-2 font-serif text-4xl font-semibold text-[#24211F] sm:text-5xl">
              Your Wishlist ({savedBooks.length})
            </h1>
          </div>
          {savedBooks.length > 0 && (
            <button
              onClick={moveAllToBag}
              className="inline-flex items-center gap-2 rounded-full bg-[#24211F] px-6 py-3 font-sans text-xs font-semibold text-white transition-colors hover:bg-[#254D3D]"
            >
              <ShoppingBag className="h-4 w-4" />
              Add All In-Stock to Bag
            </button>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-5 pt-12 sm:px-8 lg:px-10">
        {savedBooks.length === 0 ? (
          <EmptyState
            title="Your reading wishlist is empty"
            description="Tap the heart icon on any hardcover or collection to save stories for your next quiet weekend."
            actionLabel="Explore Books"
            actionTo="/books"
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {savedBooks.map((book) => (
              <div
                key={book.id}
                className="flex flex-col justify-between rounded-3xl border border-[#24211F]/8 bg-white p-5"
              >
                <div>
                  <div className="relative rounded-2xl bg-[#F2ECE1] p-6">
                    <button
                      onClick={() => toggleWishlist(book.id)}
                      aria-label="Remove from wishlist"
                      className="absolute right-3 top-3 rounded-full bg-white p-2 text-[#24211F]/55 shadow-xs transition-colors hover:text-[#F07862]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <Link to={`/books/${book.slug}`} className="mx-auto block w-36">
                      <BookCoverArt book={book} size="sm" />
                    </Link>
                  </div>

                  <p className="mt-4 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#254D3D]">
                    {book.category}
                  </p>
                  <Link to={`/books/${book.slug}`}>
                    <h3 className="mt-1 font-serif text-lg font-semibold text-[#24211F] hover:text-[#254D3D]">
                      {book.title}
                    </h3>
                  </Link>
                  <p className="font-sans text-xs text-[#24211F]/60">{book.authorName}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#24211F]/8 pt-4">
                  <span className="font-serif text-xl font-bold text-[#24211F]">
                    ${book.price.toFixed(2)}
                  </span>
                  <button
                    disabled={!book.inStock}
                    onClick={() => moveWishlistToCart(book.id)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#24211F] px-4 py-2 font-sans text-xs font-semibold text-white transition-colors hover:bg-[#254D3D] disabled:opacity-45"
                  >
                    Move to Bag
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
