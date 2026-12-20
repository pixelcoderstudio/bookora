import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="bg-[#254D3D] px-4 py-2 text-center text-[#FAF7F0]">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 font-sans text-[12px] tracking-[0.02em]">
        <Sparkles className="hidden h-3 w-3 text-[#E9B94F] sm:inline" />
        <span>
          Discover your next favorite story — Free shipping on selected collections.
        </span>
        <Link
          to="/collections"
          className="ml-1 hidden font-medium text-[#E9B94F] underline underline-offset-4 transition-opacity hover:opacity-80 sm:inline"
        >
          Shop Edit
        </Link>
      </div>
    </div>
  );
};
