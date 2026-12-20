import React from 'react';
import { motion } from 'framer-motion';
import { books } from '../data/books';

const TITLES = books.slice(0, 12).map((b) => b.title);

export const MarqueeStrip: React.FC = () => {
  const items = [...TITLES, ...TITLES];
  return (
    <div className="overflow-hidden border-y border-[#24211F]/10 bg-[#F3DAD6]/50 py-5">
      <motion.div
        className="flex w-max gap-10 whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}
      >
        {items.map((title, i) => (
          <span key={`${title}-${i}`} className="flex items-center gap-10 font-serif text-2xl italic text-[#24211F]/80">
            {title}
            <span className="h-2 w-2 rounded-full bg-[#F07862]" />
          </span>
        ))}
      </motion.div>
    </div>
  );
};
