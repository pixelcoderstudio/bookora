import React, { useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Newsletter: React.FC = () => {
  const { subscribeNewsletter } = useStore();
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (subscribeNewsletter(email)) {
      setEmail('');
    }
  };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-[#F3DAD6] px-6 py-12 sm:px-12 sm:py-16">
      <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#F07862]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 left-8 h-48 w-48 rounded-full bg-[#E9B94F]/30 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#F07862] shadow-sm">
          <Mail className="h-5 w-5" />
        </span>
        <p className="mt-4 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#24211F]/65">
          Letters From BOOKORA
        </p>
        <h3 className="mt-2 font-serif text-3xl font-semibold text-[#24211F] sm:text-4xl">
          One quiet reading letter every Sunday morning.
        </h3>
        <p className="mt-3 font-sans text-sm leading-relaxed text-[#24211F]/72 sm:text-base">
          Handpicked releases, independent press previews, and essays on slowing down with great
          stories. Zero clutter, unsubscribe anytime.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-7 flex max-w-lg flex-col gap-2.5 sm:flex-row"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="flex-1 rounded-full border border-[#24211F]/15 bg-white px-5 py-3.5 font-sans text-sm text-[#24211F] placeholder-[#24211F]/45 focus:border-[#24211F] focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#24211F] px-7 py-3.5 font-sans text-sm font-semibold text-[#FAF7F0] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#254D3D]"
          >
            Join Readers
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
        <p className="mt-3 font-sans text-[11px] text-[#24211F]/55">
          Demo newsletter form — subscriptions are stored locally in your browser.
        </p>
      </div>
    </div>
  );
};
