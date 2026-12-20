import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { authors } from '../data/authors';
import { BOOK_CATEGORIES } from '../data/books';
import { BookCategory } from '../types';
import { AuthorCard } from '../components/AuthorCard';

export const AuthorsPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState<BookCategory | 'All'>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return authors.filter((a) => {
      if (genre !== 'All' && a.primaryGenre !== genre && !a.genres.includes(genre)) return false;
      if (q) {
        return (
          a.name.toLowerCase().includes(q) ||
          a.location.toLowerCase().includes(q) ||
          a.primaryGenre.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [query, genre]);

  return (
    <div className="pb-24">
      <section className="border-b border-[#24211F]/8 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#254D3D]">
            Author Directory
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-[#24211F] sm:text-5xl lg:text-6xl">
            Remarkable Voices
          </h1>
          <p className="mt-4 max-w-2xl font-sans text-base text-[#24211F]/70">
            Meet the fictional novelists, essayists, historians, and illustrators behind our
            BOOKORA catalog.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative max-w-md flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#24211F]/40" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search authors by name or city…"
                className="w-full rounded-full border border-[#24211F]/15 bg-[#FAF7F0] py-3 pl-11 pr-4 font-sans text-sm focus:border-[#254D3D] focus:outline-none"
              />
            </div>

            <select
              value={genre}
              onChange={(e) => setGenre(e.target.value as any)}
              className="rounded-full border border-[#24211F]/15 bg-white px-5 py-3 font-sans text-sm font-medium focus:border-[#254D3D] focus:outline-none"
            >
              <option value="All">All Genres</option>
              {BOOK_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-5 pt-12 sm:px-8 lg:px-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((author) => (
            <AuthorCard key={author.id} author={author} variant="card" />
          ))}
        </div>
      </section>
    </div>
  );
};
