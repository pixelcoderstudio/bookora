import React from 'react';
import { Link } from 'react-router-dom';
import { Author } from '../types';
import { getBooksByAuthor } from '../data/books';

interface AuthorCardProps {
  author: Author;
  variant?: 'circle' | 'card';
}

export const AuthorCard: React.FC<AuthorCardProps> = ({
  author,
  variant = 'card',
}) => {
  const bookCount = getBooksByAuthor(author.id).length;

  if (variant === 'circle') {
    return (
      <Link
        to={`/authors/${author.slug}`}
        className="group flex flex-col items-center text-center"
      >
        <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-[#FAF7F0] bg-[#ECE4D5] shadow-md ring-1 ring-[#24211F]/10 transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-[1.03] sm:h-32 sm:w-32">
          <img
            src={author.portraitUrl}
            alt={author.name}
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        </div>
        <h3 className="mt-4 font-serif text-lg font-semibold text-[#24211F] transition-colors group-hover:text-[#254D3D]">
          {author.name}
        </h3>
        <p className="font-sans text-xs text-[#24211F]/55">
          {author.primaryGenre} · {bookCount} {bookCount === 1 ? 'book' : 'books'}
        </p>
      </Link>
    );
  }

  return (
    <Link
      to={`/authors/${author.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-[#24211F]/8 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#24211F]/18 hover:shadow-[0_18px_36px_-20px_rgba(36,33,31,0.18)]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECE4D5]">
        <img
          src={author.portraitUrl}
          alt={author.name}
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute left-3.5 top-3.5 rounded-full bg-[#FAF7F0]/92 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-[#24211F]">
          {author.primaryGenre}
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="font-serif text-xl font-semibold text-[#24211F] transition-colors group-hover:text-[#254D3D]">
            {author.name}
          </h3>
          <p className="mt-0.5 font-sans text-xs text-[#24211F]/55">{author.location}</p>
          <p className="mt-3 line-clamp-2 font-sans text-sm leading-relaxed text-[#24211F]/70">
            {author.bio}
          </p>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-[#24211F]/8 pt-3 font-sans text-xs font-medium">
          <span className="text-[#254D3D]">
            {bookCount} {bookCount === 1 ? 'Published Title' : 'Published Titles'}
          </span>
          <span className="text-[#24211F]/60 group-hover:text-[#24211F]">View Profile →</span>
        </div>
      </div>
    </Link>
  );
};
