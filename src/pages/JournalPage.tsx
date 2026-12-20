import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, Clock } from 'lucide-react';
import { articles, ARTICLE_CATEGORIES } from '../data/articles';
import { ArticleCategory } from '../types';

export const JournalPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ArticleCategory | 'All'>('All');

  const featured = articles.find((a) => a.featured) || articles[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (category !== 'All' && a.category !== category) return false;
      if (q) {
        return (
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [query, category]);

  return (
    <div className="pb-24">
      <section className="border-b border-[#24211F]/8 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#254D3D]">
            The BOOKORA Journal
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-[#24211F] sm:text-5xl lg:text-6xl">
            Reading Journal
          </h1>
          <p className="mt-3 max-w-2xl font-sans text-base text-[#24211F]/70">
            Fifteen sample essays, author conversations, curated booklists, and reflections on
            slowing down with paper pages.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1380px] px-5 pt-12 sm:px-8 lg:px-10">
        {/* Featured Editorial Story */}
        <Link
          to={`/journal/${featured.slug}`}
          className="group grid overflow-hidden rounded-[32px] border border-[#24211F]/10 bg-white lg:grid-cols-12"
        >
          <div className="overflow-hidden lg:col-span-7">
            <img
              src={featured.imageUrl}
              alt={featured.title}
              className="h-full min-h-[280px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-5">
            <span className="inline-block w-fit rounded-full bg-[#F3DAD6] px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F07862]">
              Featured Essay · {featured.category}
            </span>
            <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#24211F] group-hover:text-[#254D3D]">
              {featured.title}
            </h2>
            <p className="mt-3 font-sans text-sm leading-relaxed text-[#24211F]/72">
              {featured.excerpt}
            </p>
            <div className="mt-6 flex items-center justify-between border-t border-[#24211F]/8 pt-4 font-sans text-xs text-[#24211F]/60">
              <span>
                {featured.authorName} · {featured.readTime}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#254D3D]">
                Read Essay <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </Link>

        {/* Search & Category Filter */}
        <div className="mt-12 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            {(['All', ...ARTICLE_CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`shrink-0 rounded-full border px-4 py-2 font-sans text-xs font-medium transition-colors ${
                  category === cat
                    ? 'border-[#24211F] bg-[#24211F] text-white'
                    : 'border-[#24211F]/14 bg-white text-[#24211F]/78 hover:border-[#24211F]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#24211F]/40" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles…"
              className="w-full rounded-full border border-[#24211F]/14 bg-white py-2.5 pl-10 pr-4 font-sans text-xs focus:border-[#254D3D] focus:outline-none"
            />
          </div>
        </div>

        {/* Articles Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <Link
              key={article.id}
              to={`/journal/${article.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#24211F]/8 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#ECE4D5]">
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 font-sans text-[11px]">
                    <span className="font-semibold uppercase tracking-[0.12em] text-[#254D3D]">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#24211F]/45">
                      <Clock className="h-3 w-3" />
                      {article.readTime}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-[#24211F] group-hover:text-[#254D3D]">
                    {article.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 font-sans text-sm text-[#24211F]/68">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#24211F]/8 pt-3.5 font-sans text-xs text-[#24211F]/55">
                  <span>{article.authorName}</span>
                  <span>{article.publishedDate}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
