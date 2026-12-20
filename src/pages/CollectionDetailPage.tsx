import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Quote } from 'lucide-react';
import { getCollectionBySlug, collections } from '../data/collections';
import { getBookById } from '../data/books';
import { BookCard } from '../components/BookCard';
import { EmptyState } from '../components/EmptyState';

export const CollectionDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const collection = slug ? getCollectionBySlug(slug) : undefined;

  if (!collection) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-24">
        <EmptyState
          title="Collection not found"
          description="Explore our curated editorial shelves instead."
          actionLabel="All Collections"
          actionTo="/collections"
        />
      </div>
    );
  }

  const collectionBooks = collection.featuredBookIds
    .map((id) => getBookById(id))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  const otherCollections = collections.filter((c) => c.id !== collection.id).slice(0, 3);

  return (
    <div className="pb-24">
      {/* Colored Editorial Hero Banner */}
      <section
        className="py-16 lg:py-24"
        style={{ backgroundColor: collection.bgColor, color: collection.textColor }}
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Link
            to="/collections"
            className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] opacity-80 hover:opacity-100"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Collections
          </Link>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full border border-current/25 px-3.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.16em]">
                {collection.badge} · {collectionBooks.length} Titles
              </span>
              <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight sm:text-6xl">
                {collection.title}
              </h1>
              <p className="mt-4 max-w-xl font-sans text-base leading-relaxed opacity-85 sm:text-lg">
                {collection.description}
              </p>

              <div className="mt-8 flex items-start gap-3 border-l-2 border-current/35 pl-4">
                <Quote className="mt-0.5 h-5 w-5 shrink-0 opacity-70" />
                <p className="font-serif text-lg italic opacity-90">
                  {collection.curatorNote}
                </p>
              </div>
            </div>

            {collection.heroImage && (
              <div className="flex justify-center lg:col-span-5 lg:justify-end">
                <div className="w-60 overflow-hidden rounded-xl shadow-2xl sm:w-72">
                  <img
                    src={collection.heroImage}
                    alt={collection.title}
                    className="aspect-[2/3] w-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Books Grid */}
      <section className="mx-auto max-w-[1380px] px-5 pt-16 sm:px-8 lg:px-10">
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
          {collectionBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      {/* More Collections */}
      <section className="mx-auto mt-20 max-w-[1380px] border-t border-[#24211F]/10 px-5 pt-14 sm:px-8 lg:px-10">
        <h2 className="font-serif text-2xl font-semibold text-[#24211F]">
          More Editorial Shelves
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {otherCollections.map((col) => (
            <Link
              key={col.id}
              to={`/collections/${col.slug}`}
              className="rounded-2xl p-6 transition-transform hover:-translate-y-1"
              style={{ backgroundColor: col.bgColor, color: col.textColor }}
            >
              <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] opacity-75">
                {col.badge}
              </span>
              <h3 className="mt-1 font-serif text-xl font-semibold">{col.title}</h3>
              <p className="mt-2 font-sans text-xs opacity-80">
                {col.featuredBookIds.length} curated books →
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
