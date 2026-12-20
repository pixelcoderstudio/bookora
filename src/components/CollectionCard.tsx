import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Collection } from '../types';
import { getBookById } from '../data/books';
import { BookCoverArt } from './BookCoverArt';

interface CollectionCardProps {
  collection: Collection;
}

export const CollectionCard: React.FC<CollectionCardProps> = ({ collection }) => {
  const previewBooks = collection.featuredBookIds
    .slice(0, 2)
    .map((id) => getBookById(id))
    .filter(Boolean);

  return (
    <Link
      to={`/collections/${collection.slug}`}
      className="group relative flex min-h-[310px] flex-col justify-between overflow-hidden rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1.5"
      style={{ backgroundColor: collection.bgColor, color: collection.textColor }}
    >
      {/* Subtle decorative corner glow */}
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full opacity-20 blur-2xl"
        style={{ backgroundColor: collection.accentColor }}
      />

      <div className="relative z-10 flex items-start justify-between gap-4">
        <span
          className="rounded-full border border-current/20 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] opacity-85"
        >
          {collection.badge}
        </span>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-current/20 transition-transform duration-300 group-hover:rotate-45 group-hover:bg-white/15">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      {/* Stacked cover previews on right */}
      <div className="pointer-events-none absolute -bottom-5 right-5 flex items-end gap-2 sm:right-6">
        {previewBooks[1] && (
          <div className="w-20 -rotate-6 opacity-80 transition-transform duration-500 group-hover:-rotate-12 group-hover:translate-y-[-6px] sm:w-24">
            <BookCoverArt book={previewBooks[1]} size="xs" />
          </div>
        )}
        {previewBooks[0] && (
          <div className="w-24 rotate-3 transition-transform duration-500 group-hover:rotate-6 group-hover:translate-y-[-10px] sm:w-28">
            <BookCoverArt book={previewBooks[0]} size="sm" />
          </div>
        )}
      </div>

      <div className="relative z-10 max-w-[66%] pt-10">
        <h3 className="font-serif text-2xl font-semibold leading-tight sm:text-3xl">
          {collection.title}
        </h3>
        <p className="mt-2 font-sans text-xs leading-relaxed opacity-80 sm:text-sm">
          {collection.subtitle}
        </p>
        <p className="mt-4 font-sans text-xs font-semibold uppercase tracking-[0.14em] opacity-75">
          {collection.featuredBookIds.length} Books Curated
        </p>
      </div>
    </Link>
  );
};
