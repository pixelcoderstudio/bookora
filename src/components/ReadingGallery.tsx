import React from 'react';
import { motion } from 'framer-motion';

const TILES = [
  {
    src: '/images/editorial-bookshop.jpg',
    caption: 'The flagship reading room',
    span: 'md:col-span-7 md:row-span-2',
    h: 'h-[320px] md:h-full min-h-[320px]',
  },
  {
    src: '/images/editorial-reading-desk.jpg',
    caption: 'Slow mornings, open pages',
    span: 'md:col-span-5',
    h: 'h-[240px]',
  },
  {
    src: 'https://images.pexels.com/photos/8263075/pexels-photo-8263075.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    caption: 'Reading corners by the window',
    span: 'md:col-span-5',
    h: 'h-[240px]',
  },
  {
    src: 'https://images.pexels.com/photos/13278839/pexels-photo-13278839.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    caption: 'Stacks worth wandering',
    span: 'md:col-span-4',
    h: 'h-[240px]',
  },
  {
    src: 'https://images.pexels.com/photos/7837258/pexels-photo-7837258.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    caption: 'Tea, ink & chapter one',
    span: 'md:col-span-4',
    h: 'h-[240px]',
  },
  {
    src: 'https://images.pexels.com/photos/4861308/pexels-photo-4861308.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    caption: 'Community afternoons',
    span: 'md:col-span-4',
    h: 'h-[240px]',
  },
];

export const ReadingGallery: React.FC = () => (
  <section className="mx-auto max-w-[1380px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
    <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#F07862]">
          Life Between The Pages
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#24211F] sm:text-5xl">
          Moments from the <span className="italic text-[#254D3D]">reading room</span>
        </h2>
      </div>
      <p className="max-w-sm font-sans text-sm leading-relaxed text-[#24211F]/65">
        Editorial photography from our community of readers, bookbinders and quiet cafés.
      </p>
    </div>

    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-12 md:gap-5">
      {TILES.map((tile, i) => (
        <motion.figure
          key={tile.caption}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
          className={`group relative overflow-hidden rounded-3xl bg-[#ECE4D5] ${tile.span}`}
        >
          <img
            src={tile.src}
            alt={tile.caption}
            loading="lazy"
            className={`${tile.h} w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#24211F]/75 via-[#24211F]/0 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
          <figcaption className="absolute bottom-0 left-0 right-0 translate-y-2 p-6 font-serif text-xl italic text-[#FAF7F0] transition-transform duration-500 group-hover:translate-y-0">
            {tile.caption}
          </figcaption>
        </motion.figure>
      ))}
    </div>
  </section>
);
