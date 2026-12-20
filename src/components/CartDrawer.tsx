import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Minus, Plus, Trash2, ArrowRight, ShoppingBag, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getBookById } from '../data/books';
import { BookCoverArt } from './BookCoverArt';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    cartShipping,
    cartDiscount,
    cartTotal,
    couponCode,
  } = useStore();

  const freeShipThreshold = 55;
  const remaining = Math.max(0, freeShipThreshold - cartSubtotal);
  const progress = Math.min(100, (cartSubtotal / freeShipThreshold) * 100);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-50 bg-[#24211F]/45 backdrop-blur-xs"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 290 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-[#FAF7F0] shadow-2xl"
            aria-label="Shopping bag drawer"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#24211F]/10 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#254D3D]" />
                <h3 className="font-serif text-xl font-semibold text-[#24211F]">
                  Your Bag
                </h3>
                <span className="rounded-full bg-[#24211F]/8 px-2 py-0.5 font-sans text-xs font-medium text-[#24211F]/70">
                  {cart.reduce((s, i) => s + i.quantity, 0)}
                </span>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="rounded-full p-2 text-[#24211F] transition-colors hover:bg-[#24211F]/8"
                aria-label="Close bag"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free shipping meter */}
            {cart.length > 0 && (
              <div className="border-b border-[#24211F]/8 bg-white/60 px-6 py-3">
                <div className="flex items-center gap-2 font-sans text-xs text-[#24211F]/80">
                  <Truck className="h-3.5 w-3.5 text-[#254D3D]" />
                  {remaining === 0 ? (
                    <span className="font-medium text-[#254D3D]">
                      Complimentary shipping unlocked!
                    </span>
                  ) : (
                    <span>
                      Add <strong className="font-semibold">${remaining.toFixed(2)}</strong> more
                      for free shipping
                    </span>
                  )}
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#24211F]/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.35 }}
                    className="h-full rounded-full bg-[#254D3D]"
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F3DAD6]/60 text-[#F07862]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h4 className="font-serif text-xl font-medium text-[#24211F]">
                    Your bag is empty
                  </h4>
                  <p className="mt-1.5 max-w-xs font-sans text-sm text-[#24211F]/60">
                    Explore our curated shelves and tuck a new favorite story inside.
                  </p>
                  <Link
                    to="/books"
                    onClick={() => setIsCartOpen(false)}
                    className="mt-5 rounded-full bg-[#24211F] px-6 py-2.5 font-sans text-sm font-medium text-[#FAF7F0] hover:bg-[#254D3D]"
                  >
                    Browse Catalog
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {cart.map((item) => {
                    const book = getBookById(item.bookId);
                    if (!book) return null;
                    return (
                      <div
                        key={`${item.bookId}-${item.format}`}
                        className="flex gap-4 rounded-2xl border border-[#24211F]/8 bg-white p-3.5"
                      >
                        <Link
                          to={`/books/${book.slug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="w-16 shrink-0"
                        >
                          <BookCoverArt book={book} size="xs" showShadow={false} />
                        </Link>
                        <div className="flex flex-1 flex-col justify-between min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <Link
                                to={`/books/${book.slug}`}
                                onClick={() => setIsCartOpen(false)}
                                className="block truncate font-serif text-[15px] font-medium text-[#24211F] hover:text-[#254D3D]"
                              >
                                {book.title}
                              </Link>
                              <p className="truncate font-sans text-xs text-[#24211F]/60">
                                {book.authorName} · {item.format}
                              </p>
                            </div>
                            <button
                              onClick={() => removeFromCart(item.bookId, item.format)}
                              className="rounded-full p-1 text-[#24211F]/35 transition-colors hover:bg-[#F3DAD6]/50 hover:text-[#F07862]"
                              aria-label={`Remove ${book.title}`}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center rounded-full border border-[#24211F]/12 bg-[#FAF7F0]">
                              <button
                                onClick={() =>
                                  updateCartQuantity(item.bookId, item.format, item.quantity - 1)
                                }
                                className="px-2.5 py-1 text-[#24211F]/70 hover:text-[#24211F]"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="min-w-[22px] text-center font-sans text-xs font-semibold">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateCartQuantity(item.bookId, item.format, item.quantity + 1)
                                }
                                className="px-2.5 py-1 text-[#24211F]/70 hover:text-[#24211F]"
                                aria-label="Increase quantity"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="font-sans text-sm font-semibold text-[#24211F]">
                              ${(item.unitPrice * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer Totals */}
            {cart.length > 0 && (
              <div className="border-t border-[#24211F]/10 bg-white px-6 py-5">
                <div className="flex flex-col gap-2 font-sans text-sm">
                  <div className="flex justify-between text-[#24211F]/70">
                    <span>Subtotal</span>
                    <span>${cartSubtotal.toFixed(2)}</span>
                  </div>
                  {cartDiscount > 0 && (
                    <div className="flex justify-between text-[#254D3D]">
                      <span>Coupon ({couponCode})</span>
                      <span>−${cartDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#24211F]/70">
                    <span>Estimated Shipping</span>
                    <span>{cartShipping === 0 ? 'Free' : `$${cartShipping.toFixed(2)}`}</span>
                  </div>
                  <div className="mt-1 flex justify-between border-t border-[#24211F]/10 pt-2.5 font-serif text-lg font-semibold text-[#24211F]">
                    <span>Total</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-2.5">
                  <Link
                    to="/checkout"
                    onClick={() => setIsCartOpen(false)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#24211F] px-5 py-3.5 font-sans text-sm font-semibold text-[#FAF7F0] transition-colors hover:bg-[#254D3D]"
                  >
                    Proceed to Checkout
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/cart"
                    onClick={() => setIsCartOpen(false)}
                    className="inline-flex w-full items-center justify-center rounded-full border border-[#24211F]/15 px-5 py-2.5 font-sans text-xs font-semibold text-[#24211F] transition-colors hover:bg-[#FAF7F0]"
                  >
                    View Full Shopping Bag
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
