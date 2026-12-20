import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ArrowRight, Tag, ArrowLeft, X } from 'lucide-react';
import { useStore, AVAILABLE_COUPONS } from '../context/StoreContext';
import { Modal } from '../components/Modal';
import { getBookById } from '../data/books';
import { BookCoverArt } from '../components/BookCoverArt';
import { EmptyState } from '../components/EmptyState';

export const CartPage: React.FC = () => {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    cartShipping,
    cartDiscount,
    cartTotal,
    couponCode,
    applyCoupon,
    removeCoupon,
    clearCart,
  } = useStore();
  const [confirmClear, setConfirmClear] = useState(false);
  const [couponInput, setCouponInput] = useState('');

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    if (applyCoupon(couponInput)) {
      setCouponInput('');
    }
  };

  return (
    <div className="min-h-[72vh] pb-24">
      <section className="border-b border-[#24211F]/8 bg-white py-14">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#254D3D]">
            Shopping Bag
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-[#24211F] sm:text-5xl">
            Your Selected Reads
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-5 pt-12 sm:px-8 lg:px-10">
        {cart.length === 0 ? (
          <EmptyState
            title="Your shopping bag is currently empty"
            description="Discover our curated bestsellers, indie press hardcovers, and seasonal editions."
            actionLabel="Browse Books"
            actionTo="/books"
          />
        ) : (
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Items List */}
            <div className="flex flex-col gap-4 lg:col-span-8">
              {cart.map((item) => {
                const book = getBookById(item.bookId);
                if (!book) return null;

                return (
                  <div
                    key={`${item.bookId}-${item.format}`}
                    className="flex flex-col gap-5 rounded-3xl border border-[#24211F]/10 bg-white p-5 sm:flex-row sm:items-center"
                  >
                    <Link to={`/books/${book.slug}`} className="w-24 shrink-0 sm:w-28">
                      <BookCoverArt book={book} size="sm" />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between gap-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <Link
                            to={`/books/${book.slug}`}
                            className="font-serif text-xl font-semibold text-[#24211F] hover:text-[#254D3D]"
                          >
                            {book.title}
                          </Link>
                          <p className="font-sans text-sm text-[#24211F]/65">{book.authorName}</p>
                          <span className="mt-2 inline-block rounded-full bg-[#FAF7F0] px-3 py-1 font-sans text-xs font-medium text-[#24211F]">
                            {item.format}
                          </span>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.bookId, item.format)}
                          className="rounded-full p-2 text-[#24211F]/40 transition-colors hover:bg-[#F3DAD6]/50 hover:text-[#F07862]"
                          aria-label={`Remove ${book.title}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#24211F]/8 pt-4">
                        <div className="flex items-center rounded-full border border-[#24211F]/16 bg-[#FAF7F0]">
                          <button
                            onClick={() =>
                              updateCartQuantity(item.bookId, item.format, item.quantity - 1)
                            }
                            className="px-3.5 py-1.5 text-[#24211F]/70 hover:text-[#24211F]"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[28px] text-center font-sans text-sm font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateCartQuantity(item.bookId, item.format, item.quantity + 1)
                            }
                            className="px-3.5 py-1.5 text-[#24211F]/70 hover:text-[#24211F]"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="font-serif text-xl font-bold text-[#24211F]">
                            ${(item.unitPrice * item.quantity).toFixed(2)}
                          </p>
                          <p className="font-sans text-[11px] text-[#24211F]/50">
                            ${item.unitPrice.toFixed(2)} each
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              <Link
                to="/books"
                className="mt-2 inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[#254D3D] hover:underline"
              >
                <ArrowLeft className="h-4 w-4" />
                Continue Shopping
              </Link>
              <button
                onClick={() => setConfirmClear(true)}
                className="mt-2 inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-[#24211F]/55 hover:text-[#F07862]"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear entire bag
              </button>
              <Modal
                open={confirmClear}
                onClose={() => setConfirmClear(false)}
                title="Clear your bag?"
                footer={
                  <>
                    <button
                      onClick={() => setConfirmClear(false)}
                      className="rounded-full border border-[#24211F]/18 px-5 py-2.5 font-sans text-xs font-semibold text-[#24211F] hover:bg-white"
                    >
                      Keep items
                    </button>
                    <button
                      onClick={() => {
                        clearCart();
                        setConfirmClear(false);
                      }}
                      className="rounded-full bg-[#F07862] px-5 py-2.5 font-sans text-xs font-semibold text-white hover:bg-[#e56851]"
                    >
                      Yes, clear bag
                    </button>
                  </>
                }
              >
                All titles and the applied coupon will be removed from this browser's bag.
              </Modal>
            </div>

            {/* Order Summary Panel */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-3xl border border-[#24211F]/10 bg-white p-7">
                <h2 className="font-serif text-2xl font-semibold text-[#24211F]">
                  Order Summary
                </h2>

                {/* Coupon Form */}
                <form onSubmit={handleApplyCoupon} className="mt-5">
                  <label className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#24211F]/55">
                    Discount Code (Demo)
                  </label>
                  <div className="mt-2 flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#24211F]/40" />
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="BOOKORA15"
                        className="w-full rounded-full border border-[#24211F]/16 bg-[#FAF7F0] py-2.5 pl-9 pr-3 font-sans text-xs uppercase tracking-wider focus:border-[#254D3D] focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="rounded-full bg-[#24211F] px-5 py-2.5 font-sans text-xs font-semibold text-white hover:bg-[#254D3D]"
                    >
                      Apply
                    </button>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {Object.keys(AVAILABLE_COUPONS).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => applyCoupon(code)}
                        className="rounded-full border border-dashed border-[#24211F]/25 px-2.5 py-0.5 font-sans text-[10px] font-semibold text-[#254D3D] hover:border-[#254D3D]"
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                </form>

                {couponCode && (
                  <div className="mt-4 flex items-center justify-between rounded-xl bg-[#254D3D]/8 px-3.5 py-2 font-sans text-xs text-[#254D3D]">
                    <span className="font-semibold">{couponCode} applied</span>
                    <button onClick={removeCoupon} aria-label="Remove coupon">
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}

                <div className="mt-6 flex flex-col gap-3 border-t border-[#24211F]/10 pt-5 font-sans text-sm">
                  <div className="flex justify-between text-[#24211F]/72">
                    <span>Subtotal</span>
                    <span>${cartSubtotal.toFixed(2)}</span>
                  </div>
                  {cartDiscount > 0 && (
                    <div className="flex justify-between text-[#254D3D]">
                      <span>Discount ({couponCode})</span>
                      <span>−${cartDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#24211F]/72">
                    <span>Shipping Estimate</span>
                    <span>{cartShipping === 0 ? 'Free' : `$${cartShipping.toFixed(2)}`}</span>
                  </div>
                  <div className="mt-2 flex justify-between border-t border-[#24211F]/10 pt-4 font-serif text-2xl font-bold text-[#24211F]">
                    <span>Total</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                </div>

                <Link
                  to="/checkout"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#24211F] px-6 py-4 font-sans text-sm font-semibold text-white transition-colors hover:bg-[#254D3D]"
                >
                  Proceed to Checkout
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <p className="mt-3 text-center font-sans text-[11px] text-[#24211F]/50">
                  Demo storefront checkout — no real payment is processed.
                </p>
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
};
