import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Heart, Leaf, Sparkles } from 'lucide-react';
import { Newsletter } from '../components/Newsletter';

export const AboutPage: React.FC = () => {
  return (
    <div className="pb-24">
      {/* Hero */}
      <section className="border-b border-[#24211F]/8 bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1380px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-6">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#F07862]">
              Our Story
            </p>
            <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight text-[#24211F] sm:text-6xl">
              Built for readers who still turn corners down in pencil.
            </h1>
            <p className="mt-5 font-sans text-base leading-relaxed text-[#24211F]/72 sm:text-lg">
              BOOKORA began with a simple frustration: online bookstores had turned literary
              discovery into cluttered warehouse aisles. We wanted a digital reading room that
              felt like sunlight spilling over an oak table.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/books"
                className="inline-flex items-center gap-2 rounded-full bg-[#24211F] px-7 py-3.5 font-sans text-sm font-semibold text-white hover:bg-[#254D3D]"
              >
                Explore Our Shelves
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/journal"
                className="inline-flex items-center gap-2 rounded-full border border-[#24211F]/18 px-7 py-3.5 font-sans text-sm font-semibold text-[#24211F] hover:bg-[#FAF7F0]"
              >
                Read the Journal
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[32px] shadow-2xl">
              <img
                src="/images/editorial-bookshop.jpg"
                alt="BOOKORA flagship independent bookstore interior"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy & Mission */}
      <section className="mx-auto max-w-[1380px] px-5 py-20 sm:px-8 lg:px-10">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: BookOpen,
              title: 'Human Curation',
              text: 'No noisy algorithms—every mood edit is arranged like a seasonal front-window display.',
              bg: '#F3DAD6',
            },
            {
              icon: Sparkles,
              title: 'Tactile Craft',
              text: 'We celebrate independent presses, sewn bindings, cream stock, and enduring typography.',
              bg: '#E9B94F',
            },
            {
              icon: Leaf,
              title: 'Thoughtful Shipping',
              text: 'Illustrative eco-wrapped parcels packed carefully without plastic clutter.',
              bg: '#FAF7F0',
            },
            {
              icon: Heart,
              title: 'Reader Community',
              text: 'A calm space for honest notes, Sunday essays, and slow reading goals.',
              bg: '#FFFFFF',
            },
          ].map(({ icon: Icon, title, text, bg }) => (
            <div
              key={title}
              className="rounded-3xl border border-[#24211F]/8 p-7"
              style={{ backgroundColor: bg }}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#24211F] text-[#E9B94F]">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-serif text-xl font-semibold text-[#24211F]">{title}</h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-[#24211F]/72">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Secondary Editorial Spread */}
      <section className="bg-[#254D3D] py-20 text-[#FAF7F0]">
        <div className="mx-auto grid max-w-[1380px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <img
              src="/images/editorial-reading-desk.jpg"
              alt="Open hardcover book on travertine reading desk"
              className="aspect-[4/3] w-full rounded-[28px] object-cover shadow-2xl"
            />
          </div>
          <div className="lg:col-span-7">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#E9B94F]">
              Our Mission
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-5xl">
              To make discovering a great book feel unhurried again.
            </h2>
            <p className="mt-5 max-w-xl font-sans text-base leading-relaxed text-[#FAF7F0]/80">
              Whether you are browsing Under $15 pocket editions or commissioning a signed
              collector’s hardcover, BOOKORA gives stories generous white space to breathe.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-white/15 pt-8">
              <div>
                <p className="font-serif text-3xl font-bold text-[#E9B94F]">42+</p>
                <p className="mt-1 font-sans text-xs text-white/65">Sample Editions</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-[#E9B94F]">11</p>
                <p className="mt-1 font-sans text-xs text-white/65">Curated Genres</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-[#E9B94F]">15</p>
                <p className="mt-1 font-sans text-xs text-white/65">Journal Essays</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <Newsletter />
      </section>
    </div>
  );
};
