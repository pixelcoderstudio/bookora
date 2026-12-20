import React from 'react';
import { collections } from '../data/collections';
import { CollectionCard } from '../components/CollectionCard';

export const CollectionsPage: React.FC = () => {
  return (
    <div className="pb-24">
      <section className="border-b border-[#24211F]/8 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#F07862]">
            Editorial Shelves
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-[#24211F] sm:text-5xl lg:text-6xl">
            Curated Collections
          </h1>
          <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-[#24211F]/70">
            Thoughtful reading edits organized by season, atmosphere, and literary craft — just
            like the front window tables inside our independent bookshop.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-5 pt-12 sm:px-8 lg:px-10">
        <div className="grid gap-6 md:grid-cols-2">
          {collections.map((collection) => (
            <CollectionCard key={collection.id} collection={collection} />
          ))}
        </div>
      </section>
    </div>
  );
};
