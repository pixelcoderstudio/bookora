import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Award, Quote } from 'lucide-react';
import { authors, getAuthorBySlug, getAuthorById } from '../data/authors';
import { getBooksByAuthor } from '../data/books';
import { BookCard } from '../components/BookCard';
import { AuthorCard } from '../components/AuthorCard';
import { EmptyState } from '../components/EmptyState';

export const AuthorDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const author = slug ? getAuthorBySlug(slug) || getAuthorById(slug) : undefined;

  if (!author) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-24">
        <EmptyState
          title="Author not found"
          description="Browse our full directory of remarkable storytellers."
          actionLabel="All Authors"
          actionTo="/authors"
        />
      </div>
    );
  }

  const authorBooks = getBooksByAuthor(author.id);
  const relatedAuthors = authors
    .filter((a) => a.id !== author.id)
    .slice(0, 4);

  return (
    <div className="pb-24">
      <div className="border-b border-[#24211F]/8 bg-white py-4">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Link
            to="/authors"
            className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-[#24211F]/65 hover:text-[#24211F]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Author Directory
          </Link>
        </div>
      </div>

      {/* Author Profile Header */}
      <section className="border-b border-[#24211F]/8 bg-[#FAF7F0] py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1380px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="flex justify-center lg:col-span-4">
            <div className="aspect-[4/5] w-full max-w-xs overflow-hidden rounded-[32px] border-4 border-white shadow-xl">
              <img
                src={author.portraitUrl}
                alt={author.name}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              {author.genres.map((g) => (
                <span
                  key={g}
                  className="rounded-full bg-[#254D3D]/10 px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#254D3D]"
                >
                  {g}
                </span>
              ))}
            </div>

            <h1 className="mt-4 font-serif text-4xl font-semibold text-[#24211F] sm:text-6xl">
              {author.name}
            </h1>
            <p className="mt-2 inline-flex items-center gap-1.5 font-sans text-sm text-[#24211F]/60">
              <MapPin className="h-4 w-4 text-[#F07862]" />
              {author.location} · {author.socialHandle}
            </p>

            <p className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-[#24211F]/78">
              {author.longBio}
            </p>

            <blockquote className="mt-6 flex max-w-xl items-start gap-3 rounded-2xl bg-white p-5 shadow-xs">
              <Quote className="mt-0.5 h-5 w-5 shrink-0 text-[#E9B94F]" />
              <p className="font-serif text-lg italic text-[#24211F]">
                “{author.quote}”
              </p>
            </blockquote>

            {author.awards.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {author.awards.map((award) => (
                  <span
                    key={award}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E9B94F] bg-[#E9B94F]/15 px-3.5 py-1.5 font-sans text-xs font-semibold text-[#24211F]"
                  >
                    <Award className="h-3.5 w-3.5 text-[#254D3D]" />
                    {award}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Complete Book Collection */}
      <section className="mx-auto max-w-[1380px] px-5 pt-16 sm:px-8 lg:px-10">
        <h2 className="font-serif text-3xl font-semibold text-[#24211F]">
          Books by {author.name} ({authorBooks.length})
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
          {authorBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      {/* Related Authors */}
      <section className="mx-auto mt-20 max-w-[1380px] border-t border-[#24211F]/10 px-5 pt-16 sm:px-8 lg:px-10">
        <h2 className="font-serif text-2xl font-semibold text-[#24211F]">
          Discover More Authors
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {relatedAuthors.map((rel) => (
            <AuthorCard key={rel.id} author={rel} variant="circle" />
          ))}
        </div>
      </section>
    </div>
  );
};
