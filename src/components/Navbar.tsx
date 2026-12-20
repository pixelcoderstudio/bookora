import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ArrowRight,
  BookOpen,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Discover', to: '/bestsellers' },
  { label: 'Books', to: '/books' },
  { label: 'Authors', to: '/authors' },
  { label: 'Collections', to: '/collections' },
  { label: 'About', to: '/about' },
];

export const Navbar: React.FC = () => {
  const { cartCount, wishlistCount, setIsCartOpen, setIsSearchOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b transition-all duration-300 ${
          scrolled
            ? 'border-[#24211F]/12 bg-[#FAF7F0]/95 shadow-[0_6px_24px_-16px_rgba(36,33,31,0.18)] backdrop-blur-md'
            : 'border-[#24211F]/8 bg-[#FAF7F0]'
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-[1380px] items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Mobile menu toggle */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-full p-2 text-[#24211F] transition-colors hover:bg-[#24211F]/6"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>

          {/* BOOKORA Typographic Wordmark */}
          <Link
            to="/"
            className="group flex items-center gap-2 focus:outline-none"
            aria-label="BOOKORA Home"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#254D3D] text-[#E9B94F] transition-transform duration-300 group-hover:rotate-6">
              <BookOpen className="h-3.5 w-3.5" />
            </span>
            <span className="font-serif text-[23px] font-bold tracking-[0.06em] text-[#24211F] sm:text-[26px]">
              BOOK<span className="italic font-normal text-[#F07862]">O</span>RA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 font-sans text-[14px] font-medium tracking-[0.01em] transition-colors ${
                    isActive
                      ? 'text-[#254D3D]'
                      : 'text-[#24211F]/78 hover:text-[#24211F]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavDot"
                        className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#F07862]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-full text-[#24211F] transition-colors hover:bg-[#24211F]/6"
              aria-label="Search books and authors"
              title="Search"
            >
              <Search className="h-[19px] w-[19px]" strokeWidth={1.75} />
            </button>

            <Link
              to="/account"
              className="hidden h-9 w-9 items-center justify-center rounded-full text-[#24211F] transition-colors hover:bg-[#24211F]/6 sm:flex"
              aria-label="Customer account"
              title="Account"
            >
              <User className="h-[19px] w-[19px]" strokeWidth={1.75} />
            </Link>

            <Link
              to="/wishlist"
              className="relative flex h-9 w-9 items-center justify-center rounded-full text-[#24211F] transition-colors hover:bg-[#24211F]/6"
              aria-label={`Wishlist (${wishlistCount} saved)`}
              title="Wishlist"
            >
              <Heart className="h-[19px] w-[19px]" strokeWidth={1.75} />
              {wishlistCount > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#F07862] px-1 font-sans text-[10px] font-bold text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex h-9 items-center gap-1.5 rounded-full bg-[#24211F] px-3 text-[#FAF7F0] transition-colors hover:bg-[#254D3D] sm:px-3.5"
              aria-label={`Shopping bag (${cartCount} items)`}
            >
              <ShoppingBag className="h-[16px] w-[16px]" strokeWidth={1.8} />
              <span className="font-sans text-[12px] font-semibold">{cartCount}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-[#24211F]/40 backdrop-blur-xs lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed inset-y-0 left-0 z-50 flex w-[86%] max-w-sm flex-col bg-[#FAF7F0] shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-[#24211F]/10 px-6 py-5">
                <span className="font-serif text-2xl font-bold tracking-[0.06em] text-[#24211F]">
                  BOOK<span className="italic font-normal text-[#F07862]">O</span>RA
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full p-2 text-[#24211F] hover:bg-[#24211F]/8"
                  aria-label="Close navigation menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6">
                <nav className="flex flex-col gap-1">
                  {NAV_LINKS.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      end={link.to === '/'}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-xl px-4 py-3 font-serif text-xl transition-colors ${
                          isActive
                            ? 'bg-[#254D3D] text-[#FAF7F0]'
                            : 'text-[#24211F] hover:bg-[#24211F]/6'
                        }`
                      }
                    >
                      {link.label}
                      <ArrowRight className="h-4 w-4 opacity-50" />
                    </NavLink>
                  ))}
                </nav>

                <div className="my-6 border-t border-[#24211F]/10" />

                <div className="flex flex-col gap-2 font-sans text-sm">
                  <Link
                    to="/journal"
                    className="rounded-xl px-4 py-2.5 text-[#24211F]/80 hover:bg-[#24211F]/6"
                  >
                    Reading Journal
                  </Link>
                  <Link
                    to="/reviews"
                    className="rounded-xl px-4 py-2.5 text-[#24211F]/80 hover:bg-[#24211F]/6"
                  >
                    Reader Reviews
                  </Link>
                  <Link
                    to="/account"
                    className="rounded-xl px-4 py-2.5 text-[#24211F]/80 hover:bg-[#24211F]/6"
                  >
                    My Account (Demo)
                  </Link>
                  <Link
                    to="/wishlist"
                    className="rounded-xl px-4 py-2.5 text-[#24211F]/80 hover:bg-[#24211F]/6"
                  >
                    Wishlist ({wishlistCount})
                  </Link>
                  <Link
                    to="/cart"
                    className="rounded-xl px-4 py-2.5 text-[#24211F]/80 hover:bg-[#24211F]/6"
                  >
                    Shopping Bag ({cartCount})
                  </Link>
                  <Link
                    to="/contact"
                    className="rounded-xl px-4 py-2.5 text-[#24211F]/80 hover:bg-[#24211F]/6"
                  >
                    Contact & Support
                  </Link>
                </div>
              </div>

              <div className="border-t border-[#24211F]/10 bg-[#F3DAD6]/40 px-6 py-4">
                <p className="font-sans text-xs text-[#24211F]/70">
                  Demo coupons: <span className="font-semibold">BOOKORA15</span>,{' '}
                  <span className="font-semibold">CHAPTER10</span>
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
