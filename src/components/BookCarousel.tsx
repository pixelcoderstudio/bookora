import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Book } from '../types';
import { BookCard } from './BookCard';

interface BookCarouselProps {
  books: Book[];
}

export const BookCarousel: React.FC<BookCarouselProps> = ({ books }) => {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: number) => {
    if (!trackRef.current) return;
    const width = trackRef.current.clientWidth;
    trackRef.current.scrollBy({ left: dir * width * 0.72, behavior: 'smooth' });
  };

  return (
    <div className="relative">
      {/* Scroll Controls */}
      <div className="mb-5 flex items-center justify-end gap-2">
        <button
          onClick={() => scrollBy(-1)}
          aria-label="Scroll left"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#24211F]/16 bg-white text-[#24211F] transition-colors hover:border-[#24211F] hover:bg-[#24211F] hover:text-white"
        >
          <ChevronLeft className="h-4.5 w-4.5" />
        </button>
        <button
          onClick={() => scrollBy(1)}
          aria-label="Scroll right"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#24211F]/16 bg-white text-[#24211F] transition-colors hover:border-[#24211F] hover:bg-[#24211F] hover:text-white"
        >
          <ChevronRight className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* Horizontal scroll track */}
      <div
        ref={trackRef}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0 sm:gap-6"
      >
        {books.map((book) => (
          <div
            key={book.id}
            className="w-[70%] shrink-0 snap-start sm:w-[44%] md:w-[31%] lg:w-[23.2%]"
          >
            <BookCard book={book} />
          </div>
        ))}
      </div>
    </div>
  );
};
