import React, { useMemo, useState } from 'react';
import { Star } from 'lucide-react';
import { books } from '../data/books';
import { useStore } from '../context/StoreContext';
import { ReviewCard } from '../components/ReviewCard';

type SortKey = 'newest' | 'highest' | 'lowest' | 'helpful';

const EMPTY_FORM = { bookId: books[0].id, name: '', location: '', rating: 5, title: '', comment: '' };

export const ReviewsPage: React.FC = () => {
  const { reviews, addReview, addToast } = useStore();
  const [bookFilter, setBookFilter] = useState<string>('all');
  const [starFilter, setStarFilter] = useState<number>(0);
  const [sort, setSort] = useState<SortKey>('newest');
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');

  const scoped = useMemo(
    () => reviews.filter((r) => bookFilter === 'all' || r.bookId === bookFilter),
    [reviews, bookFilter]
  );

  const distribution = [5, 4, 3, 2, 1].map((s) => {
    const n = scoped.filter((r) => Math.round(r.rating) === s).length;
    return { s, n, pct: scoped.length ? Math.round((n / scoped.length) * 100) : 0 };
  });

  const average = scoped.length
    ? (scoped.reduce((sum, r) => sum + r.rating, 0) / scoped.length).toFixed(1)
    : '0.0';

  const shown = useMemo(() => {
    const list = scoped.filter((r) => !starFilter || Math.round(r.rating) === starFilter);
    switch (sort) {
      case 'highest':
        return [...list].sort((a, b) => b.rating - a.rating);
      case 'lowest':
        return [...list].sort((a, b) => a.rating - b.rating);
      case 'helpful':
        return [...list].sort((a, b) => b.helpfulCount - a.helpfulCount);
      default:
        return [...list].sort((a, b) => b.date.localeCompare(a.date));
    }
  }, [scoped, starFilter, sort]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.title.trim() || !form.comment.trim()) {
      setError('Please add your name, a headline, and a few words about the book.');
      return;
    }
    setError('');
    addReview({
      bookId: form.bookId,
      reviewerName: form.name.trim(),
      reviewerLocation: form.location.trim() || 'Reader',
      rating: form.rating,
      title: form.title.trim(),
      comment: `${form.comment.trim()} (Demo review)`,
    });
    setForm({ ...EMPTY_FORM, bookId: form.bookId });
  };

  const bookTitle = (id: string) => books.find((b) => b.id === id)?.title ?? 'Book';

  return (
    <div className="pb-24">
      <section className="border-b border-[#24211F]/8 bg-white py-16">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#F07862]">
            Reader Reviews
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-[#24211F] sm:text-5xl lg:text-6xl">
            What readers are saying
          </h1>
          <p className="mt-4 max-w-2xl font-sans text-sm text-[#24211F]/65">
            Sample reviews and ratings are illustrative demonstration content. New reviews you submit
            are saved only in this browser.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1380px] px-5 pt-12 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Summary + Form */}
          <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <div className="rounded-3xl border border-[#24211F]/10 bg-white p-7">
              <div className="flex items-end gap-4">
                <span className="font-serif text-6xl font-bold text-[#24211F]">{average}</span>
                <div className="pb-2">
                  <div className="flex text-[#E9B94F]">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < Math.round(Number(average)) ? 'fill-current' : 'text-[#24211F]/15'}`}
                      />
                    ))}
                  </div>
                  <p className="mt-1 font-sans text-xs text-[#24211F]/55">{scoped.length} reviews</p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                {distribution.map((row) => (
                  <button
                    key={row.s}
                    onClick={() => setStarFilter(starFilter === row.s ? 0 : row.s)}
                    className={`flex items-center gap-3 rounded-lg px-1.5 py-1 font-sans text-xs transition-colors ${
                      starFilter === row.s ? 'bg-[#FAF7F0]' : 'hover:bg-[#FAF7F0]/70'
                    }`}
                    aria-label={`Filter ${row.s} star reviews`}
                  >
                    <span className="w-12 text-left text-[#24211F]/70">{row.s} star</span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#24211F]/10">
                      <div className="h-full rounded-full bg-[#E9B94F]" style={{ width: `${row.pct}%` }} />
                    </div>
                    <span className="w-8 text-right text-[#24211F]/55">{row.pct}%</span>
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="rounded-3xl border border-[#24211F]/10 bg-white p-7">
              <h2 className="font-serif text-2xl font-semibold text-[#24211F]">Write a review</h2>
              <p className="mt-1 font-sans text-xs text-[#24211F]/55">Frontend demo — saved to localStorage.</p>

              {error && (
                <div className="mt-4 rounded-xl bg-[#F3DAD6] px-4 py-2.5 font-sans text-xs font-semibold text-[#F07862]">
                  {error}
                </div>
              )}

              <div className="mt-5 flex flex-col gap-3 font-sans text-sm">
                <select
                  value={form.bookId}
                  onChange={(e) => setForm({ ...form, bookId: e.target.value })}
                  className="rounded-xl border border-[#24211F]/14 bg-[#FAF7F0] px-4 py-2.5 focus:border-[#254D3D] focus:outline-none"
                >
                  {books.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.title}
                    </option>
                  ))}
                </select>
                <div className="flex gap-1" role="radiogroup" aria-label="Your rating">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button type="button" key={s} onClick={() => setForm({ ...form, rating: s })} className="p-0.5" aria-label={`${s} stars`}>
                      <Star className={`h-6 w-6 ${s <= form.rating ? 'fill-[#E9B94F] text-[#E9B94F]' : 'text-[#24211F]/20'}`} />
                    </button>
                  ))}
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="rounded-xl border border-[#24211F]/14 bg-[#FAF7F0] px-4 py-2.5 focus:border-[#254D3D] focus:outline-none"
                  />
                  <input
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="City (optional)"
                    className="rounded-xl border border-[#24211F]/14 bg-[#FAF7F0] px-4 py-2.5 focus:border-[#254D3D] focus:outline-none"
                  />
                </div>
                <input
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Headline"
                  className="rounded-xl border border-[#24211F]/14 bg-[#FAF7F0] px-4 py-2.5 focus:border-[#254D3D] focus:outline-none"
                />
                <textarea
                  rows={4}
                  value={form.comment}
                  onChange={(e) => setForm({ ...form, comment: e.target.value })}
                  placeholder="What stayed with you?"
                  className="rounded-xl border border-[#24211F]/14 bg-[#FAF7F0] px-4 py-2.5 focus:border-[#254D3D] focus:outline-none"
                />
                <button
                  type="submit"
                  onClick={() => addToast('Thanks for sharing!', `Review for ${bookTitle(form.bookId)} is being saved.`, 'info')}
                  className="rounded-full bg-[#24211F] px-5 py-3 font-sans text-xs font-semibold text-white transition-colors hover:bg-[#254D3D]"
                >
                  Submit demo review
                </button>
              </div>
            </form>
          </aside>

          {/* Review list */}
          <div className="lg:col-span-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="no-scrollbar flex gap-2 overflow-x-auto">
                <select
                  value={bookFilter}
                  onChange={(e) => setBookFilter(e.target.value)}
                  aria-label="Filter by book"
                  className="max-w-[260px] rounded-full border border-[#24211F]/14 bg-white px-4 py-2 font-sans text-xs font-medium"
                >
                  <option value="all">All books</option>
                  {books.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.title}
                    </option>
                  ))}
                </select>
              </div>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                aria-label="Sort reviews"
                className="rounded-full border border-[#24211F]/14 bg-white px-4 py-2 font-sans text-xs font-medium"
              >
                <option value="newest">Sort: Newest</option>
                <option value="highest">Sort: Highest rated</option>
                <option value="lowest">Sort: Lowest rated</option>
                <option value="helpful">Sort: Most helpful</option>
              </select>
            </div>

            <p className="mt-5 font-sans text-xs text-[#24211F]/55">
              Showing {shown.length} review{shown.length === 1 ? '' : 's'}
              {starFilter ? ` with ${starFilter} stars` : ''}.
            </p>

            <div className="mt-5 flex flex-col gap-4">
              {shown.length === 0 ? (
                <div className="rounded-2xl border border-[#24211F]/8 bg-white p-10 text-center font-sans text-sm text-[#24211F]/65">
                  No reviews match these filters yet.
                </div>
              ) : (
                shown.map((r) => (
                  <div key={r.id}>
                    <p className="mb-2 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#254D3D]">
                      {bookTitle(r.bookId)}
                    </p>
                    <ReviewCard review={r} />
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
