import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Mail, MapPin, Phone, Truck, RotateCcw, Send } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const FAQS = [
  {
    q: 'Are orders placed on BOOKORA real?',
    a: 'No. BOOKORA is a premium commercial frontend React template created by PixelCoderStudio at Megamart. All checkout steps, coupons, account orders, and reviews run locally in browser storage with zero real charges.',
  },
  {
    q: 'How does shipping work in this template?',
    a: 'Standard shipping is $4.95 or free automatically on orders over $55 (or with demo coupon code FREESHIP). Express air courier is simulated at $12.00 inside the checkout.',
  },
  {
    q: 'Can I customize book covers, pricing, and brand colors?',
    a: 'Yes! Product listings live cleanly inside src/data/books.ts, authors in src/data/authors.ts, and colors inside src/index.css. See the included README.md for step-by-step instructions.',
  },
  {
    q: 'What is the demo returns policy?',
    a: 'In a live store deployment, unread hardcovers and paperbacks may be returned within 30 days of delivery. You can edit all policy wording directly in src/pages/ContactPage.tsx.',
  },
];

export const ContactPage: React.FC = () => {
  const { addToast } = useStore();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    addToast('Message received (demo)', 'Thank you for writing to BOOKORA.', 'success');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="pb-24">
      <section className="border-b border-[#24211F]/8 bg-white py-16">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#F07862]">
            Help Center & Support
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-[#24211F] sm:text-5xl">
            How can we help you today?
          </h1>
          <p className="mt-3 max-w-xl font-sans text-base text-[#24211F]/68">
            Reach out regarding book recommendations, order simulations, or template questions.
            Contact details below are editable placeholders.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1380px] px-5 pt-14 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-[#24211F]/10 bg-white p-8"
            >
              <h2 className="font-serif text-2xl font-semibold text-[#24211F]">
                Send a Note
              </h2>
              <p className="mt-1 font-sans text-xs text-[#24211F]/55">
                Demonstration form — triggers instant frontend confirmation toast.
              </p>

              <div className="mt-6 flex flex-col gap-4 font-sans text-sm">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="rounded-xl border border-[#24211F]/14 bg-[#FAF7F0] px-4 py-3 focus:border-[#254D3D] focus:outline-none"
                  />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your Email"
                    className="rounded-xl border border-[#24211F]/14 bg-[#FAF7F0] px-4 py-3 focus:border-[#254D3D] focus:outline-none"
                  />
                </div>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your question or book request…"
                  className="rounded-xl border border-[#24211F]/14 bg-[#FAF7F0] px-4 py-3 focus:border-[#254D3D] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-[#24211F] px-7 py-3.5 font-sans text-sm font-semibold text-white transition-colors hover:bg-[#254D3D]"
                >
                  <Send className="h-4 w-4" />
                  Send Message (Demo)
                </button>
              </div>
            </form>

            {/* FAQ Accordion */}
            <div id="faq" className="mt-12">
              <h2 className="font-serif text-3xl font-semibold text-[#24211F]">
                Frequently Asked Questions
              </h2>
              <div className="mt-6 flex flex-col gap-3">
                {FAQS.map((faq, idx) => {
                  const open = openFaq === idx;
                  return (
                    <div
                      key={faq.q}
                      className="overflow-hidden rounded-2xl border border-[#24211F]/10 bg-white"
                    >
                      <button
                        onClick={() => setOpenFaq(open ? null : idx)}
                        className="flex w-full items-center justify-between px-6 py-4 text-left font-serif text-lg font-medium text-[#24211F]"
                      >
                        {faq.q}
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#254D3D] transition-transform ${
                            open ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {open && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <p className="border-t border-[#24211F]/8 px-6 py-4 font-sans text-sm leading-relaxed text-[#24211F]/72">
                              {faq.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Placeholder Contact & Policies */}
          <aside className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-3xl bg-[#254D3D] p-8 text-[#FAF7F0]">
              <h3 className="font-serif text-2xl font-semibold">Bookshop Details</h3>
              <p className="mt-1 font-sans text-xs text-white/60">
                Editable placeholder contact info for buyers.
              </p>

              <div className="mt-6 flex flex-col gap-4 font-sans text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4.5 w-4.5 text-[#E9B94F]" />
                  <span>42 Rue des Livres, Literary Quarter (Placeholder)</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4.5 w-4.5 text-[#E9B94F]" />
                  <span>hello@bookora-example.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4.5 w-4.5 text-[#E9B94F]" />
                  <span>+1 (555) 019-2834</span>
                </div>
              </div>
            </div>

            <div
              id="shipping"
              className="rounded-3xl border border-[#24211F]/10 bg-white p-7"
            >
              <div className="flex items-center gap-2 font-serif text-xl font-semibold text-[#24211F]">
                <Truck className="h-5 w-5 text-[#254D3D]" />
                Shipping Information
              </div>
              <p className="mt-3 font-sans text-sm leading-relaxed text-[#24211F]/72">
                Orders over $55 qualify for free standard courier delivery inside this storefront
                simulation. Parcels ship within 1–2 business days wrapped in recyclable cream kraft
                paper.
              </p>
            </div>

            <div
              id="returns"
              className="rounded-3xl border border-[#24211F]/10 bg-white p-7"
            >
              <div className="flex items-center gap-2 font-serif text-xl font-semibold text-[#24211F]">
                <RotateCcw className="h-5 w-5 text-[#F07862]" />
                Returns Policy
              </div>
              <p className="mt-3 font-sans text-sm leading-relaxed text-[#24211F]/72">
                Unread editions in original clothbound condition can be returned within 30 days.
                (Illustrative sample policy — customize to match your live store policies.)
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
