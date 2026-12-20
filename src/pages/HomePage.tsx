import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Star,
  Sparkles,
  Award,
  Quote,
  Copy,
  BookOpen,
} from 'lucide-react';
import {
  books,
  getBestsellers,
  getNewArrivals,
  getEditorsPick,
} from '../data/books';
import { authors } from '../data/authors';
import { MOOD_CARDS } from '../data/collections';
import { TESTIMONIALS } from '../data/reviews';
import { useStore } from '../context/StoreContext';
import { BookCoverArt } from '../components/BookCoverArt';
import { BookCard } from '../components/BookCard';
import { BookCarousel } from '../components/BookCarousel';
import { AuthorCard } from '../components/AuthorCard';
import { Newsletter } from '../components/Newsletter';
import { MarqueeStrip } from '../components/MarqueeStrip';

import { ReadingGallery } from '../components/ReadingGallery';
import { OfferCountdown } from '../components/OfferCountdown';

export const HomePage: React.FC = () => {
  const { addToast } = useStore();
  const bestsellers = getBestsellers(8);
  const newArrivals = getNewArrivals();
  const editorsPick = getEditorsPick();
  const featuredAuthors = authors.filter((a) => a.featured).slice(0, 6);

  const heroBook1 = books[0]; // The Glass Observatory
  const heroBook2 = books[1]; // The Velvet Archive
  const heroBook3 = books[2]; // Salt & Sunlight

  const copyCoupon = () => {
    try {
      navigator.clipboard.writeText('BOOKORA15');
    } catch {}
    addToast('Code BOOKORA15 copied!', 'Apply it in your Shopping Bag or Checkout.', 'success');
  };

  return (
    <div className="overflow-x-clip">
      {/* SECTION A — EDITORIAL HERO */}
      <section className="relative border-b border-[#24211F]/8 bg-[#FAF7F0] paper-grain">
        {/* Decorative background geometry */}
        <div className="pointer-events-none absolute right-0 top-0 h-full w-[44%] bg-[#F3DAD6]/42 hidden lg:block" />
        <div className="pointer-events-none absolute right-[36%] top-12 h-44 w-44 rounded-full bg-[#E9B94F]/22 blur-2xl" />
        <div className="pointer-events-none absolute -left-24 bottom-10 h-80 w-80 animate-blob rounded-full bg-[#F3DAD6] opacity-70 blur-3xl" />
        <div className="pointer-events-none absolute left-[40%] top-[60%] h-56 w-56 animate-blob rounded-full bg-[#254D3D]/15 blur-3xl [animation-delay:-6s]" />

        <div className="mx-auto grid max-w-[1380px] items-center gap-12 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:pb-24 lg:pt-20">
          {/* Left Typographic Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 lg:col-span-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#254D3D]/20 bg-white/80 px-4 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#254D3D]">
              <Sparkles className="h-3 w-3 text-[#F07862]" />
              Independent Editorial Bookstore · Est. 2024
            </span>

            <h1 className="mt-6 font-serif text-[46px] font-semibold leading-[1.03] tracking-[-0.02em] text-[#24211F] sm:text-[64px] xl:text-[74px]">
              Stories worth{' '}
              <span className="italic font-normal text-[#254D3D]">getting lost</span> in.
            </h1>

            <p className="mt-6 max-w-lg font-sans text-base leading-relaxed text-[#24211F]/72 sm:text-lg">
              Explore extraordinary books, discover remarkable authors and find your next
              unforgettable read — curated with the warmth of an independent corner shop.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                to="/books"
                className="inline-flex items-center gap-2 rounded-full bg-[#24211F] px-7 py-4 font-sans text-sm font-semibold text-[#FAF7F0] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#254D3D]"
              >
                Explore Books
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/collections"
                className="inline-flex items-center gap-2 rounded-full border border-[#24211F]/22 bg-white px-7 py-4 font-sans text-sm font-semibold text-[#24211F] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#24211F]"
              >
                Discover Collections
              </Link>
            </div>

            {/* Editorial social proof strip */}
            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-[#24211F]/10 pt-6 font-sans text-xs text-[#24211F]/65">
              <div>
                <p className="font-serif text-xl font-bold text-[#24211F]">42+</p>
                <p>Curated Titles</p>
              </div>
              <div className="h-7 w-[1px] bg-[#24211F]/12" />
              <div>
                <p className="font-serif text-xl font-bold text-[#24211F]">12</p>
                <p>Featured Authors</p>
              </div>
              <div className="h-7 w-[1px] bg-[#24211F]/12" />
              <div>
                <p className="flex items-center gap-1 font-serif text-xl font-bold text-[#24211F]">
                  4.8 <Star className="h-3.5 w-3.5 fill-[#E9B94F] text-[#E9B94F]" />
                </p>
                <p>Reader Rating (Demo)</p>
              </div>
            </div>
          </motion.div>

          {/* Right Overlapping Floating Book Composition */}
          <div className="relative mx-auto flex w-full max-w-lg items-center justify-center py-6 lg:col-span-6 lg:max-w-none lg:py-0">
            {/* Rotating circular editorial badge */}
            <div className="pointer-events-none absolute right-0 top-0 z-30 hidden h-28 w-28 sm:block">
              <div className="relative h-full w-full animate-spin-slow rounded-full bg-[#254D3D] text-[#E9B94F] shadow-xl">
                <svg viewBox="0 0 120 120" className="h-full w-full">
                  <defs>
                    <path id="badgeCircle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
                  </defs>
                  <text className="fill-current font-sans text-[10.5px] font-semibold uppercase tracking-[0.22em]">
                    <textPath href="#badgeCircle">Independent • Curated • Editorial • Bookora •</textPath>
                  </text>
                </svg>
                <span className="absolute inset-0 flex items-center justify-center font-serif text-2xl italic text-[#FAF7F0]">
                  B
                </span>
              </div>
            </div>

            {/* Soft circular editorial plaque */}
            <div className="pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-[#24211F]/10 sm:h-[430px] sm:w-[430px]" />
            <div className="pointer-events-none absolute h-[260px] w-[260px] rounded-full bg-[#E9B94F]/25 sm:h-[340px] sm:w-[340px]" />

            <div className="relative flex h-[380px] w-full items-center justify-center sm:h-[470px]">
              {/* Left Tilted Book */}
              <motion.div
                initial={{ opacity: 0, x: -30, rotate: -14 }}
                animate={{ opacity: 1, x: 0, rotate: -9 }}
                transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -12, rotate: -6, transition: { duration: 0.3 } }}
                className="absolute left-[4%] top-[16%] z-10 w-[135px] sm:left-[8%] sm:w-[175px] lg:left-[6%] xl:w-[190px]"
              >
                <Link to={`/books/${heroBook2.slug}`} className="group block">
                  <BookCoverArt book={heroBook2} size="md" />
                </Link>
              </motion.div>

              {/* Center Hero Flagship Book */}
              <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="relative z-20 w-[185px] sm:w-[235px] xl:w-[260px]"
              >
                <Link to={`/books/${heroBook1.slug}`} className="group block">
                  <BookCoverArt book={heroBook1} size="lg" />
                </Link>
                {/* Floating Bestseller Label */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
                  className="absolute -left-8 -top-4 rounded-full bg-white px-3.5 py-2 shadow-lg sm:-left-12"
                >
                  <div className="flex items-center gap-1.5 font-sans text-[11px] font-bold text-[#24211F]">
                    <Award className="h-3.5 w-3.5 text-[#F07862]" />
                    #1 Bestseller
                  </div>
                </motion.div>
              </motion.div>

              {/* Right Tilted Book */}
              <motion.div
                initial={{ opacity: 0, x: 30, rotate: 14 }}
                animate={{ opacity: 1, x: 0, rotate: 9 }}
                transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -12, rotate: 6, transition: { duration: 0.3 } }}
                className="absolute bottom-[10%] right-[4%] z-10 w-[135px] sm:right-[7%] sm:w-[170px] lg:right-[4%] xl:w-[188px]"
              >
                <Link to={`/books/${heroBook3.slug}`} className="group block">
                  <BookCoverArt book={heroBook3} size="md" />
                </Link>
                <div className="absolute -bottom-3 -left-6 rounded-full bg-[#254D3D] px-3 py-1 font-sans text-[10px] font-semibold text-[#E9B94F] shadow-md">
                  Save 18%
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <MarqueeStrip />

      {/* SECTION B — SHOP BY MOOD */}
      <section className="mx-auto max-w-[1380px] px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#F07862]">
              Shop By Mood
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#24211F] sm:text-4xl lg:text-[42px]">
              Follow the feeling you want tonight.
            </h2>
          </div>
          <Link
            to="/collections"
            className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[#254D3D] hover:underline"
          >
            All 8 Collections
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {MOOD_CARDS.map((mood, idx) => (
            <motion.div
              key={mood.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
            >
              <Link
                to={`/collections/${mood.collectionSlug}`}
                className="group relative flex h-[280px] flex-col justify-between overflow-hidden rounded-3xl p-5 transition-transform duration-300 hover:-translate-y-1.5"
                style={{ backgroundColor: mood.bgColor, color: mood.textColor }}
              >
                <div className="relative z-10">
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] opacity-75">
                    {mood.bookCount} Titles
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-semibold leading-tight">
                    {mood.title}
                  </h3>
                  <p className="mt-1.5 font-sans text-xs opacity-80">{mood.subtitle}</p>
                </div>

                {/* Tilted cover preview thumbnail */}
                <div className="relative z-10 flex items-end justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-current/25 transition-transform duration-300 group-hover:translate-x-1">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                  <div className="w-20 rotate-6 overflow-hidden rounded-[4px] shadow-xl transition-transform duration-500 group-hover:rotate-3 group-hover:-translate-y-2">
                    <img
                      src={mood.coverPreview}
                      alt={mood.title}
                      className="aspect-[2/3] w-full object-cover"
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION C — BESTSELLERS (8 CARDS) */}
      <section className="border-y border-[#24211F]/8 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#254D3D]">
                Reader Favorites
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#24211F] sm:text-4xl lg:text-[42px]">
                Current Bestsellers
              </h2>
            </div>
            <Link
              to="/bestsellers"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#24211F]/16 px-5 py-2.5 font-sans text-xs font-semibold text-[#24211F] transition-colors hover:bg-[#24211F] hover:text-white"
            >
              View Top 20 Ranking
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {bestsellers.map((book, idx) => (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: (idx % 4) * 0.06 }}
              >
                <BookCard book={book} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION D — EDITOR'S PICK */}
      <section className="mx-auto max-w-[1380px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="overflow-hidden rounded-[36px] bg-[#254D3D] text-[#FAF7F0]">
          <div className="grid items-center gap-12 p-8 sm:p-12 lg:grid-cols-12 lg:gap-10 lg:p-16">
            {/* Large featured hardcover */}
            <div className="flex justify-center lg:col-span-5">
              <motion.div
                whileHover={{ y: -8, rotate: -1 }}
                transition={{ duration: 0.35 }}
                className="relative w-56 sm:w-72"
              >
                <Link to={`/books/${editorsPick.slug}`} className="group block">
                  <BookCoverArt book={editorsPick} size="xl" />
                </Link>
                <div className="absolute -bottom-4 -right-6 rounded-full bg-[#E9B94F] px-4 py-2 font-sans text-xs font-bold text-[#24211F] shadow-xl">
                  2025 Gold Selection
                </div>
              </motion.div>
            </div>

            {/* Editorial narrative */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E9B94F]/40 bg-[#E9B94F]/12 px-4 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E9B94F]">
                <BookOpen className="h-3.5 w-3.5" />
                Editor's Pick
              </span>

              <h2 className="mt-5 font-serif text-3xl font-semibold leading-tight sm:text-5xl">
                Our pick for your next chapter.
              </h2>

              <p className="mt-6 font-serif text-2xl italic text-[#E9B94F]">
                {editorsPick.title} — by {editorsPick.authorName}
              </p>

              <p className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-[#FAF7F0]/80 sm:text-base">
                {editorsPick.description}
              </p>

              <blockquote className="mt-6 border-l-2 border-[#F07862] pl-4 font-serif text-base italic text-[#FAF7F0]/90">
                {editorsPick.excerpt}
              </blockquote>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <div>
                  <p className="font-sans text-xs uppercase tracking-[0.14em] text-[#FAF7F0]/55">
                    Hardcover Edition
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-3xl font-bold text-white">
                      ${editorsPick.price.toFixed(2)}
                    </span>
                    {editorsPick.originalPrice && (
                      <span className="font-sans text-sm text-white/45 line-through">
                        ${editorsPick.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>

                <Link
                  to={`/books/${editorsPick.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#E9B94F] px-7 py-3.5 font-sans text-sm font-bold text-[#24211F] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#f2c55c]"
                >
                  Discover Book
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION E — NEW ARRIVALS CAROUSEL */}
      <section className="mx-auto max-w-[1380px] px-5 pb-20 sm:px-8 lg:px-10 lg:pb-24">
        <div>
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#F07862]">
            Fresh Off The Press
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#24211F] sm:text-4xl lg:text-[42px]">
            New Arrivals
          </h2>
        </div>

        <div className="-mt-6">
          <BookCarousel books={newArrivals} />
        </div>
      </section>

      {/* SECTION F — SPECIAL OFFER BANNER */}
      <section className="mx-auto max-w-[1380px] px-5 pb-20 sm:px-8 lg:px-10 lg:pb-24">
        <div className="relative overflow-hidden rounded-[32px] bg-[#F07862] px-7 py-14 text-white sm:px-14 sm:py-16">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#E9B94F]/35 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 right-12 hidden opacity-15 lg:block">
            <BookOpen className="h-64 w-64 -rotate-12" strokeWidth={0.7} />
          </div>

          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <span className="inline-block rounded-full bg-white/20 px-3.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-xs">
                Illustrative Collection Offer
              </span>
              <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight sm:text-5xl">
                Your next favorite is waiting.
              </h2>
              <p className="mt-3 font-sans text-sm leading-relaxed text-white/90 sm:text-base">
                Save 15% on curated hardcovers during our seasonal reading week using our
                demonstration coupon code below. (Illustrative offer only.)
              </p>
              <OfferCountdown />
            </div>

            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <button
                onClick={copyCoupon}
                className="group inline-flex items-center gap-3 rounded-full border-2 border-dashed border-white/60 bg-white/15 px-6 py-3.5 font-sans text-sm font-bold tracking-[0.12em] text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-[#24211F]"
              >
                BOOKORA15
                <Copy className="h-4 w-4 opacity-80" />
              </button>
              <Link
                to="/books"
                className="inline-flex items-center gap-2 rounded-full bg-[#24211F] px-7 py-4 font-sans text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#254D3D]"
              >
                Shop Sale Shelf
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL PHOTO GALLERY */}
      <ReadingGallery />

      {/* SECTION G — POPULAR AUTHORS */}
      <section className="border-y border-[#24211F]/8 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#254D3D]">
                Voices We Love
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#24211F] sm:text-4xl">
                Popular Authors
              </h2>
            </div>
            <Link
              to="/authors"
              className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[#254D3D] hover:underline"
            >
              Meet All 12 Authors
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
            {featuredAuthors.map((author) => (
              <AuthorCard key={author.id} author={author} variant="circle" />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION H — READER COMMUNITY (TESTIMONIALS + NEWSLETTER) */}
      <section className="mx-auto max-w-[1380px] px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="text-center">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#F07862]">
            Reader Community
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#24211F] sm:text-4xl">
            Notes from quiet nightstands worldwide.
          </h2>
          <p className="mx-auto mt-2 max-w-md font-sans text-xs text-[#24211F]/55">
            Sample reader testimonials displayed for demonstration purposes.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="flex flex-col justify-between rounded-3xl border border-[#24211F]/8 bg-white p-7 shadow-xs"
            >
              <div>
                <Quote className="h-6 w-6 text-[#E9B94F]" />
                <p className="mt-4 font-serif text-lg leading-relaxed text-[#24211F]">
                  “{t.quote}”
                </p>
              </div>
              <div className="mt-6 border-t border-[#24211F]/8 pt-4 font-sans text-xs">
                <p className="font-semibold text-[#24211F]">{t.name}</p>
                <p className="text-[#24211F]/55">
                  {t.role} · {t.location}
                </p>
                <p className="mt-1 text-[#254D3D]">Favorite: {t.favoriteBook}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <Newsletter />
        </div>
      </section>
    </div>
  );
};
