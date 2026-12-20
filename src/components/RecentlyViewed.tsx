import React, { useEffect, useState } from 'react';
import { getBookById } from '../data/books';
import { BookCard } from './BookCard';

const KEY = 'bookora_recent_v1';

const readIds = (): string[] => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
};

export const RecentlyViewed: React.FC<{ currentId: string }> = ({ currentId }) => {
  const [ids, setIds] = useState<string[]>(readIds);

  useEffect(() => {
    setIds((prev) => {
      const next = [currentId, ...prev.filter((i) => i !== currentId)].slice(0, 8);
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, [currentId]);

  const others = ids
    .filter((i) => i !== currentId)
    .map((i) => getBookById(i))
    .filter((b): b is NonNullable<typeof b> => Boolean(b))
    .slice(0, 4);

  if (others.length === 0) return null;

  return (
    <section className="mx-auto mt-20 max-w-[1380px] border-t border-[#24211F]/10 px-5 pt-16 sm:px-8 lg:px-10">
      <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#254D3D]">
        Your Browsing History
      </p>
      <h2 className="mt-2 font-serif text-3xl font-semibold text-[#24211F]">Recently viewed</h2>
      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
        {others.map((b) => (
          <BookCard key={b.id} book={b} />
        ))}
      </div>
    </section>
  );
};
