import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';

export const NotFoundPage: React.FC = () => (
  <div className="relative flex min-h-[72vh] items-center justify-center overflow-hidden px-5 py-24">
    <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 animate-blob rounded-full bg-[#F3DAD6] opacity-70 blur-3xl" />
    <div className="pointer-events-none absolute -right-16 bottom-10 h-64 w-64 animate-blob rounded-full bg-[#E9B94F]/30 blur-3xl" />

    <div className="relative z-10 max-w-xl text-center">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#254D3D] text-[#E9B94F]">
        <BookOpen className="h-6 w-6" />
      </span>
      <p className="mt-6 font-serif text-8xl font-bold text-[#24211F]/15">404</p>
      <h1 className="-mt-4 font-serif text-3xl font-semibold text-[#24211F] sm:text-4xl">
        This chapter seems to be missing.
      </h1>
      <p className="mt-4 font-sans text-sm leading-relaxed text-[#24211F]/65">
        The page you are looking for has moved or never existed. Let us guide you back to the shelves.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-[#24211F] px-6 py-3 font-sans text-sm font-semibold text-[#FAF7F0] hover:bg-[#254D3D]"
        >
          Back to Home
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/books"
          className="inline-flex items-center gap-2 rounded-full border border-[#24211F]/18 px-6 py-3 font-sans text-sm font-semibold text-[#24211F] hover:bg-white"
        >
          Browse Catalog
        </Link>
      </div>
    </div>
  </div>
);
