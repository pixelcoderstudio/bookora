import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  CreditCard,
  Truck,
  Tag,
  Package,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getBookById } from '../data/books';
import { Order } from '../types';
import { EmptyState } from '../components/EmptyState';

const DELIVERY_OPTIONS = [
  { id: 'standard', label: 'Standard Courier (4–6 business days)', fee: 4.95 },
  { id: 'express', label: 'Express Air (2–3 business days)', fee: 12.0 },
  { id: 'pickup', label: 'Bookshop Pickup (Ready in 24h)', fee: 0 },
];

const PAYMENT_OPTIONS = [
  { id: 'card', label: 'Demo Card ending in 4242 (No real charge)' },
  { id: 'bank', label: 'Demo Bank Transfer (Simulation only)' },
  { id: 'gift', label: 'BOOKORA Gift Voucher (Demo)' },
];

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    cartDiscount,
    couponCode,
    applyCoupon,
    profile,
    addresses,
    placeOrder,
  } = useStore();

  const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0];

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [couponInput, setCouponInput] = useState('');
  const [error, setError] = useState('');

  // Form fields
  const [fullName, setFullName] = useState(profile.fullName);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);

  const [street, setStreet] = useState(defaultAddr?.street || '');
  const [city, setCity] = useState(defaultAddr?.city || '');
  const [state, setState] = useState(defaultAddr?.state || '');
  const [postalCode, setPostalCode] = useState(defaultAddr?.postalCode || '');
  const [country, setCountry] = useState(defaultAddr?.country || 'United States');

  const [deliveryId, setDeliveryId] = useState('standard');
  const [paymentId, setPaymentId] = useState('card');

  if (cart.length === 0 && step !== 5) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-24">
        <EmptyState
          title="Your bag is empty"
          description="Add a book before entering the demonstration checkout."
          actionLabel="Explore Catalog"
          actionTo="/books"
        />
      </div>
    );
  }

  const chosenDelivery = DELIVERY_OPTIONS.find((d) => d.id === deliveryId) || DELIVERY_OPTIONS[0];
  const freeStd = cartSubtotal >= 55 || couponCode === 'FREESHIP';
  const shippingFee = deliveryId === 'standard' && freeStd ? 0 : chosenDelivery.fee;
  const orderTotal = Number(Math.max(0, cartSubtotal - cartDiscount + shippingFee).toFixed(2));
  const chosenPayment = PAYMENT_OPTIONS.find((p) => p.id === paymentId) || PAYMENT_OPTIONS[0];

  const validateAndNext = () => {
    setError('');
    if (step === 1) {
      if (!fullName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setError('Please enter your full name and a valid email address.');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!street.trim() || !city.trim() || !postalCode.trim() || !country.trim()) {
        setError('Please complete all required shipping address fields.');
        return;
      }
      setStep(3);
    } else if (step === 3) {
      setStep(4);
    } else if (step === 4) {
      const order = placeOrder({
        items: cart.map((item) => {
          const b = getBookById(item.bookId);
          return {
            bookId: item.bookId,
            title: b?.title || 'Book',
            authorName: b?.authorName || 'Author',
            format: item.format,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
          };
        }),
        subtotal: cartSubtotal,
        shipping: shippingFee,
        discount: cartDiscount,
        couponCode: couponCode || undefined,
        total: orderTotal,
        deliveryMethod: chosenDelivery.label,
        paymentMethod: chosenPayment.label,
        shippingAddress: { fullName, street, city, state, postalCode, country },
        customerEmail: email,
      });
      setPlacedOrder(order);
      setStep(5);
    }
  };

  return (
    <div className="min-h-screen pb-24">
      {/* Clear Demonstration Notice Banner */}
      <div className="border-b border-[#E9B94F]/40 bg-[#E9B94F]/25 px-4 py-2.5 text-center font-sans text-xs font-medium text-[#24211F]">
        <AlertCircle className="mr-1.5 inline h-3.5 w-3.5" />
        Demonstration Checkout: No real payment, billing, or external order processing takes place.
        Orders are saved locally inside your browser.
      </div>

      <div className="mx-auto max-w-[1200px] px-5 pt-10 sm:px-8 lg:px-10">
        {/* Progress Stepper */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#24211F]/10 pb-6">
          {[
            { num: 1, label: 'Details' },
            { num: 2, label: 'Shipping' },
            { num: 3, label: 'Delivery' },
            { num: 4, label: 'Review' },
            { num: 5, label: 'Confirmed' },
          ].map((s) => (
            <div key={s.num} className="flex items-center gap-2 font-sans text-xs font-semibold">
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full ${
                  step > s.num
                    ? 'bg-[#254D3D] text-white'
                    : step === s.num
                      ? 'bg-[#24211F] text-[#E9B94F]'
                      : 'bg-[#24211F]/10 text-[#24211F]/45'
                }`}
              >
                {step > s.num ? '✓' : s.num}
              </span>
              <span className={step === s.num ? 'text-[#24211F]' : 'text-[#24211F]/50'}>
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* Step 5 Confirmation */}
        {step === 5 && placedOrder ? (
          <div className="mx-auto max-w-2xl rounded-3xl border border-[#24211F]/10 bg-white p-8 text-center sm:p-12">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#254D3D]/12 text-[#254D3D]">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <p className="mt-5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#F07862]">
              Demo Order Confirmed
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold text-[#24211F] sm:text-4xl">
              Thank you for reading with BOOKORA.
            </h1>
            <p className="mt-3 font-sans text-sm text-[#24211F]/70">
              Demonstration confirmation <strong>#{placedOrder.id}</strong> has been saved to your
              browser order history. No payment was processed.
            </p>

            <div className="mt-8 rounded-2xl bg-[#FAF7F0] p-6 text-left font-sans text-sm">
              <div className="flex justify-between border-b border-[#24211F]/10 pb-3">
                <span className="text-[#24211F]/60">Total (Demo)</span>
                <span className="font-serif text-xl font-bold text-[#24211F]">
                  ${placedOrder.total.toFixed(2)}
                </span>
              </div>
              <p className="mt-3 text-xs text-[#24211F]/65">
                <strong>Delivery:</strong> {placedOrder.deliveryMethod}
              </p>
              <p className="mt-1 text-xs text-[#24211F]/65">
                <strong>Address:</strong> {placedOrder.shippingAddress.street},{' '}
                {placedOrder.shippingAddress.city}, {placedOrder.shippingAddress.country}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/account"
                className="rounded-full bg-[#24211F] px-7 py-3.5 font-sans text-sm font-semibold text-white hover:bg-[#254D3D]"
              >
                View Order History
              </Link>
              <Link
                to="/books"
                className="rounded-full border border-[#24211F]/18 px-7 py-3.5 font-sans text-sm font-semibold text-[#24211F] hover:bg-[#FAF7F0]"
              >
                Continue Exploring
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Step Content */}
            <div className="rounded-3xl border border-[#24211F]/10 bg-white p-6 sm:p-9 lg:col-span-7">
              {error && (
                <div className="mb-5 rounded-xl bg-[#F3DAD6] px-4 py-3 font-sans text-xs font-semibold text-[#F07862]">
                  {error}
                </div>
              )}

              {step === 1 && (
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#24211F]">
                    Step 1 — Customer Details
                  </h2>
                  <div className="mt-6 flex flex-col gap-4 font-sans text-sm">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#24211F]/70">
                        Full Name *
                      </label>
                      <input
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full rounded-xl border border-[#24211F]/15 bg-[#FAF7F0] px-4 py-3 focus:border-[#254D3D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#24211F]/70">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl border border-[#24211F]/15 bg-[#FAF7F0] px-4 py-3 focus:border-[#254D3D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#24211F]/70">
                        Phone Number (optional)
                      </label>
                      <input
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl border border-[#24211F]/15 bg-[#FAF7F0] px-4 py-3 focus:border-[#254D3D] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#24211F]">
                    Step 2 — Shipping Address
                  </h2>
                  <div className="mt-6 grid gap-4 font-sans text-sm sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-semibold text-[#24211F]/70">
                        Street Address *
                      </label>
                      <input
                        value={street}
                        onChange={(e) => setStreet(e.target.value)}
                        className="w-full rounded-xl border border-[#24211F]/15 bg-[#FAF7F0] px-4 py-3 focus:border-[#254D3D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#24211F]/70">
                        City *
                      </label>
                      <input
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full rounded-xl border border-[#24211F]/15 bg-[#FAF7F0] px-4 py-3 focus:border-[#254D3D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#24211F]/70">
                        State / Region
                      </label>
                      <input
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full rounded-xl border border-[#24211F]/15 bg-[#FAF7F0] px-4 py-3 focus:border-[#254D3D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#24211F]/70">
                        Postal Code *
                      </label>
                      <input
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        className="w-full rounded-xl border border-[#24211F]/15 bg-[#FAF7F0] px-4 py-3 focus:border-[#254D3D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#24211F]/70">
                        Country *
                      </label>
                      <input
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full rounded-xl border border-[#24211F]/15 bg-[#FAF7F0] px-4 py-3 focus:border-[#254D3D] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#24211F]">
                    Step 3 — Delivery Option
                  </h2>
                  <div className="mt-6 flex flex-col gap-3">
                    {DELIVERY_OPTIONS.map((opt) => {
                      const effectiveFee = opt.id === 'standard' && freeStd ? 0 : opt.fee;
                      const active = deliveryId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          onClick={() => setDeliveryId(opt.id)}
                          className={`flex items-center justify-between rounded-2xl border p-4 text-left transition-all ${
                            active
                              ? 'border-[#254D3D] bg-[#254D3D]/6'
                              : 'border-[#24211F]/12 hover:border-[#24211F]'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <Truck className="h-5 w-5 text-[#254D3D]" />
                            <span className="font-sans text-sm font-medium text-[#24211F]">
                              {opt.label}
                            </span>
                          </div>
                          <span className="font-sans text-sm font-bold text-[#24211F]">
                            {effectiveFee === 0 ? 'Free' : `$${effectiveFee.toFixed(2)}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#24211F]">
                    Step 4 — Review & Demo Payment
                  </h2>

                  <div className="mt-6 rounded-2xl bg-[#FAF7F0] p-5 font-sans text-xs text-[#24211F]/78">
                    <p><strong>Customer:</strong> {fullName} ({email})</p>
                    <p className="mt-1">
                      <strong>Ship to:</strong> {street}, {city}, {state} {postalCode}, {country}
                    </p>
                    <p className="mt-1"><strong>Delivery:</strong> {chosenDelivery.label}</p>
                  </div>

                  <p className="mt-6 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#24211F]/55">
                    Select Demonstration Payment Method
                  </p>
                  <div className="mt-3 flex flex-col gap-2.5">
                    {PAYMENT_OPTIONS.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => setPaymentId(p.id)}
                        className={`flex items-center gap-3 rounded-2xl border p-4 text-left font-sans text-sm ${
                          paymentId === p.id
                            ? 'border-[#254D3D] bg-[#254D3D]/6 font-medium'
                            : 'border-[#24211F]/12'
                        }`}
                      >
                        <CreditCard className="h-4.5 w-4.5 text-[#254D3D]" />
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step Navigation */}
              <div className="mt-8 flex items-center justify-between border-t border-[#24211F]/10 pt-6">
                {step > 1 ? (
                  <button
                    onClick={() => setStep((s) => (s - 1) as any)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#24211F]/16 px-5 py-2.5 font-sans text-xs font-semibold text-[#24211F] hover:bg-[#FAF7F0]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back
                  </button>
                ) : (
                  <Link
                    to="/cart"
                    className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-[#24211F]/65 hover:text-[#24211F]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Return to Bag
                  </Link>
                )}

                <button
                  onClick={validateAndNext}
                  className="inline-flex items-center gap-2 rounded-full bg-[#24211F] px-7 py-3.5 font-sans text-sm font-semibold text-white transition-colors hover:bg-[#254D3D]"
                >
                  {step === 4 ? 'Place Demo Order' : 'Continue'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-5">
              <div className="rounded-3xl border border-[#24211F]/10 bg-white p-7">
                <h3 className="flex items-center gap-2 font-serif text-xl font-semibold text-[#24211F]">
                  <Package className="h-5 w-5 text-[#254D3D]" />
                  Order Summary
                </h3>

                <div className="mt-5 flex flex-col gap-3 border-b border-[#24211F]/10 pb-5">
                  {cart.map((item) => {
                    const b = getBookById(item.bookId);
                    if (!b) return null;
                    return (
                      <div key={`${item.bookId}-${item.format}`} className="flex justify-between gap-3 font-sans text-xs">
                        <div>
                          <p className="font-semibold text-[#24211F]">
                            {b.title} × {item.quantity}
                          </p>
                          <p className="text-[#24211F]/55">{item.format}</p>
                        </div>
                        <span className="font-semibold">
                          ${(item.unitPrice * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Coupon inline */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (applyCoupon(couponInput)) setCouponInput('');
                  }}
                  className="mt-4 flex gap-2"
                >
                  <div className="relative flex-1">
                    <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#24211F]/40" />
                    <input
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Demo coupon (BOOKORA15)"
                      className="w-full rounded-full border border-[#24211F]/14 bg-[#FAF7F0] py-2 pl-9 pr-3 font-sans text-xs uppercase"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-full bg-[#24211F] px-4 py-2 font-sans text-xs font-semibold text-white"
                  >
                    Apply
                  </button>
                </form>

                <div className="mt-5 flex flex-col gap-2 font-sans text-sm">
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
                    <span>Delivery Fee</span>
                    <span>{shippingFee === 0 ? 'Free' : `$${shippingFee.toFixed(2)}`}</span>
                  </div>
                  <div className="mt-2 flex justify-between border-t border-[#24211F]/10 pt-3 font-serif text-2xl font-bold text-[#24211F]">
                    <span>Total</span>
                    <span>${orderTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};
