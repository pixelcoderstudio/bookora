import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, ArrowRight, BookOpen, Users, Layers } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { books } from '../data/books';
import { authors } from '../data/authors';
import { collections } from '../data/collections';
import { articles } from '../data/articles';
import { BookCoverArt } from './BookCoverArt';

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) setIsSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSearchOpen, setIsSearchOpen]);

  const q = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!q) {
      return {
        books: books.slice(0, 4),
        authors: authors.slice(0, 3),
        collections: collections.slice(0, 3),
        articles: articles.slice(0, 2),
      };
    }
    return {
      books: books
        .filter(
          (b) =>
            b.title.toLowerCase().includes(q) ||
            b.authorName.toLowerCase().includes(q) ||
            b.category.toLowerCase().includes(q) ||
            b.tags.some((t) => t.toLowerCase().includes(q))
        )
        .slice(0, 6),
      authors: authors
        .filter(
          (a) =>
            a.name.toLowerCase().includes(q) ||
            a.primaryGenre.toLowerCase().includes(q)
        )
        .slice(0, 4),
      collections: collections
        .filter(
          (c) =>
            c.title.toLowerCase().includes(q) ||
            c.subtitle.toLowerCase().includes(q)
        )
        .slice(0, 3),
      articles: articles
        .filter(
          (a) =>
            a.title.toLowerCase().includes(q) ||
            a.category.toLowerCase().includes(q)
        )
        .slice(0, 3),
    };
  }, [q]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearchOpen(false);
    navigate(`/books${q ? `?search=${encodeURIComponent(query.trim())}` : ''}`);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSearchOpen(false)}
            className="fixed inset-0 z-50 bg-[#24211F]/55 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-0 z-50 mx-auto max-h-[88vh] w-full max-w-4xl overflow-y-auto bg-[#FAF7F0] shadow-2xl sm:mt-8 sm:rounded-3xl"
            role="dialog"
            aria-label="Search BOOKORA"
          >
            <div className="sticky top-0 z-10 border-b border-[#24211F]/10 bg-[#FAF7F0]/95 px-6 py-5 backdrop-blur-sm">
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-3">
                <Search className="h-5 w-5 shrink-0 text-[#254D3D]" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by book title, author, genre, or collection…"
                  className="flex-1 bg-transparent font-serif text-xl text-[#24211F] placeholder-[#24211F]/40 focus:outline-none sm:text-2xl"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="rounded-full px-2.5 py-1 font-sans text-xs font-medium text-[#24211F]/60 hover:bg-[#24211F]/8"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  className="rounded-full p-2 text-[#24211F] hover:bg-[#24211F]/8"
                  aria-label="Close search"
                >
                  <X className="h-5 w-5" />
                </button>
              </form>
              <div className="mt-3 flex flex-wrap gap-2">
                {['Elena Vance', 'Dark Academia', 'Romance', 'Fantasy', 'Under $15'].map(
                  (chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => setQuery(chip)}
                      className="rounded-full border border-[#24211F]/12 bg-white px-3 py-1 font-sans text-xs text-[#24211F]/75 transition-colors hover:border-[#254D3D] hover:text-[#254D3D]"
                    >
                      {chip}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="grid gap-8 px-6 py-7 md:grid-cols-12">
              {/* Books column */}
              <div className="md:col-span-7">
                <div className="mb-4 flex items-center justify-between">
                  <h4 className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#24211F]/55">
                    <BookOpen className="h-3.5 w-3.5" />
                    {q ? `Books (${results.books.length})` : 'Popular Titles'}
                  </h4>
                  <button
                    onClick={handleSearchSubmit}
                    className="flex items-center gap-1 font-sans text-xs font-medium text-[#254D3D] hover:underline"
                  >
                    View all results
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>

                {results.books.length === 0 ? (
                  <p className="rounded-2xl bg-white/70 p-6 font-sans text-sm text-[#24211F]/60">
                    No matching books found for “{query}”. Try searching for Mystery, Romance, or
                    Elena Vance.
                  </p>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {results.books.map((book) => (
                      <Link
                        key={book.id}
                        to={`/books/${book.slug}`}
                        onClick={() => setIsSearchOpen(false)}
                        className="group flex items-center gap-3.5 rounded-2xl border border-transparent bg-white p-2.5 transition-all hover:border-[#24211F]/12 hover:shadow-sm"
                      >
                        <div className="w-12 shrink-0">
                          <BookCoverArt book={book} size="xs" showShadow={false} />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-serif text-[15px] font-medium text-[#24211F] group-hover:text-[#254D3D]">
                            {book.title}
                          </p>
                          <p className="truncate font-sans text-xs text-[#24211F]/60">
                            {book.authorName}
                          </p>
                          <p className="mt-1 font-sans text-xs font-semibold text-[#24211F]">
                            ${book.price.toFixed(2)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Authors & Collections */}
              <div className="flex flex-col gap-6 md:col-span-5">
                <div>
                  <h4 className="mb-3 flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#24211F]/55">
                    <Users className="h-3.5 w-3.5" />
                    Authors
                  </h4>
                  <div className="flex flex-col gap-2">
                    {results.authors.map((author) => (
                      <Link
                        key={author.id}
                        to={`/authors/${author.slug}`}
                        onClick={() => setIsSearchOpen(false)}
                        className="flex items-center gap-3 rounded-xl px-2 py-1.5 transition-colors hover:bg-white"
                      >
                        <img
                          src={author.portraitUrl}
                          alt={author.name}
                          className="h-9 w-9 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-sans text-sm font-medium text-[#24211F]">
                            {author.name}
                          </p>
                          <p className="font-sans text-xs text-[#24211F]/55">
                            {author.primaryGenre}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="mb-3 flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#24211F]/55">
                    <Layers className="h-3.5 w-3.5" />
                    Collections
                  </h4>
                  <div className="flex flex-col gap-2">
                    {results.collections.map((col) => (
                      <Link
                        key={col.id}
                        to={`/collections/${col.slug}`}
                        onClick={() => setIsSearchOpen(false)}
                        className="flex items-center justify-between rounded-xl border border-[#24211F]/8 bg-white px-3.5 py-2.5 transition-colors hover:border-[#254D3D]"
                      >
                        <span className="font-serif text-sm font-medium text-[#24211F]">
                          {col.title}
                        </span>
                        <span
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: col.bgColor }}
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
