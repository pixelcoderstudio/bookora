import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Camera, Globe, Mail, Share2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { subscribeNewsletter } = useStore();
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (subscribeNewsletter(email)) {
      setEmail('');
    }
  };

  return (
    <footer className="border-t border-[#24211F]/12 bg-[#24211F] text-[#FAF7F0]">
      <div className="mx-auto max-w-[1380px] px-5 pb-12 pt-20 sm:px-8 lg:px-10">
        {/* Top Row: Brand Manifesto + Newsletter */}
        <div className="grid gap-12 border-b border-white/12 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E9B94F] text-[#24211F]">
                <BookOpen className="h-4.5 w-4.5" />
              </span>
              <span className="font-serif text-3xl font-bold tracking-[0.06em] text-[#FAF7F0]">
                BOOK<span className="italic font-normal text-[#F07862]">O</span>RA
              </span>
            </Link>
            <p className="mt-5 max-w-md font-serif text-2xl leading-snug text-[#FAF7F0]/90">
              An independent editorial bookstore celebrating stories worth keeping on your shelf.
            </p>
            <p className="mt-4 max-w-md font-sans text-sm leading-relaxed text-[#FAF7F0]/60">
              Demo storefront template showcasing curated typography, local persistence, and
              interactive ecommerce patterns. No real payments are processed.
            </p>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <p className="font-sans text-xs uppercase tracking-[0.18em] text-[#E9B94F]">
              The Weekly Reading Letter
            </p>
            <h3 className="mt-2 font-serif text-2xl text-[#FAF7F0]">
              Fresh discoveries, straight to your inbox.
            </h3>
            <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 rounded-full border border-white/20 bg-white/8 px-5 py-3.5 font-sans text-sm text-[#FAF7F0] placeholder-[#FAF7F0]/45 transition-colors focus:border-[#E9B94F] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F07862] px-6 py-3.5 font-sans text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#e56851]"
              >
                Subscribe
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            <p className="mt-2.5 font-sans text-xs text-[#FAF7F0]/45">
              Illustrative newsletter demo — saved locally in browser storage.
            </p>
          </div>
        </div>

        {/* Middle Row: Columns */}
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#E9B94F]">
              Explore
            </h4>
            <ul className="mt-4 flex flex-col gap-2.5 font-sans text-sm text-[#FAF7F0]/75">
              <li><Link to="/books" className="hover:text-white">All Books (42)</Link></li>
              <li><Link to="/bestsellers" className="hover:text-white">Top 20 Bestsellers</Link></li>
              <li><Link to="/collections" className="hover:text-white">Editorial Collections</Link></li>
              <li><Link to="/authors" className="hover:text-white">Author Directory</Link></li>
              <li><Link to="/journal" className="hover:text-white">Reading Journal</Link></li>
              <li><Link to="/reviews" className="hover:text-white">Reader Reviews</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#E9B94F]">
              Collections
            </h4>
            <ul className="mt-4 flex flex-col gap-2.5 font-sans text-sm text-[#FAF7F0]/75">
              <li><Link to="/collections/the-romance-edit" className="hover:text-white">The Romance Edit</Link></li>
              <li><Link to="/collections/dark-academia" className="hover:text-white">Dark Academia</Link></li>
              <li><Link to="/collections/fantasy-worlds" className="hover:text-white">Fantasy Worlds</Link></li>
              <li><Link to="/collections/books-that-change-your-life" className="hover:text-white">Books That Change Your Life</Link></li>
              <li><Link to="/collections/under-15" className="hover:text-white">Under $15 Shelf</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#E9B94F]">
              Reader Help
            </h4>
            <ul className="mt-4 flex flex-col gap-2.5 font-sans text-sm text-[#FAF7F0]/75">
              <li><Link to="/contact" className="hover:text-white">Contact & Help Center</Link></li>
              <li><Link to="/contact#shipping" className="hover:text-white">Shipping Information</Link></li>
              <li><Link to="/contact#returns" className="hover:text-white">Returns Policy</Link></li>
              <li><Link to="/contact#faq" className="hover:text-white">FAQ Accordion</Link></li>
              <li><Link to="/account" className="hover:text-white">Demo Account & Orders</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#E9B94F]">
              Bookshop & Social
            </h4>
            <ul className="mt-4 flex flex-col gap-2.5 font-sans text-sm text-[#FAF7F0]/75">
              <li><Link to="/about" className="hover:text-white">About BOOKORA</Link></li>
              <li><Link to="/wishlist" className="hover:text-white">Saved Wishlist</Link></li>
              <li><Link to="/cart" className="hover:text-white">Shopping Bag</Link></li>
              <li className="pt-2 text-xs text-[#FAF7F0]/50">
                Placeholder Address: 42 Rue des Livres, Literary Quarter
              </li>
            </ul>
            <div className="mt-5 flex items-center gap-2.5">
              {[
                { icon: Camera, label: 'Gallery' },
                { icon: Globe, label: 'Website' },
                { icon: Mail, label: 'Email' },
                { icon: Share2, label: 'Share' },
              ].map(({ icon: Icon, label }) => (
                <Link
                  key={label}
                  to="/contact"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#FAF7F0]/70 transition-colors hover:border-[#E9B94F] hover:text-[#E9B94F]"
                >
                  <Icon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Giant editorial wordmark */}
        <div className="pointer-events-none select-none overflow-hidden pb-6">
          <p className="whitespace-nowrap text-center font-serif text-[17vw] font-bold leading-none tracking-[-0.02em] text-white/[0.06]">
            BOOKORA
          </p>
        </div>

        {/* Bottom Legal & Brand Credit */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-8 font-sans text-xs text-[#FAF7F0]/60 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} BOOKORA. All sample titles & listings are fictional for
            template demonstration.
          </p>
          <p className="font-medium text-[#FAF7F0]/90">
            Designed by{' '}
            <span className="text-[#E9B94F]">PixelCoderStudio</span> at Megamart.
          </p>
        </div>
      </div>
    </footer>
  );
};
