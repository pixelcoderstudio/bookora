import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar } from 'lucide-react';
import { articles, getArticleBySlug } from '../data/articles';
import { EmptyState } from '../components/EmptyState';

export const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) {
        setProgress(Math.min(100, (window.scrollY / total) * 100));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!article) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-24">
        <EmptyState
          title="Article not found"
          description="Explore more essays inside our Reading Journal."
          actionLabel="All Articles"
          actionTo="/journal"
        />
      </div>
    );
  }

  const related = articles
    .filter((a) => a.id !== article.id && a.category === article.category)
    .slice(0, 3);

  const fallbackRelated =
    related.length >= 2 ? related : articles.filter((a) => a.id !== article.id).slice(0, 3);

  return (
    <div className="pb-24">
      {/* Subtle top reading progress indicator */}
      <div
        className="fixed left-0 top-[74px] z-30 h-0.5 bg-[#F07862] transition-all duration-100"
        style={{ width: `${progress}%` }}
      />

      <article className="mx-auto max-w-3xl px-5 pt-12 sm:px-8">
        <Link
          to="/journal"
          className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#254D3D] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Reading Journal
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3 font-sans text-xs text-[#24211F]/60">
          <span className="rounded-full bg-[#F3DAD6] px-3 py-1 font-semibold text-[#F07862]">
            {article.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {article.publishedDate}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {article.readTime}
          </span>
        </div>

        <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#24211F] sm:text-5xl">
          {article.title}
        </h1>
        <p className="mt-4 font-sans text-lg leading-relaxed text-[#24211F]/72">
          {article.excerpt}
        </p>

        <div className="mt-6 border-y border-[#24211F]/10 py-4 font-sans text-xs">
          <span className="font-semibold text-[#24211F]">{article.authorName}</span>
          <span className="text-[#24211F]/55"> — {article.authorRole}</span>
        </div>

        <div className="my-9 overflow-hidden rounded-3xl">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="aspect-[16/10] w-full object-cover"
          />
        </div>

        <div className="space-y-6 font-serif text-lg leading-[1.82] text-[#24211F]/88">
          {article.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#24211F]/12 bg-white px-3.5 py-1 font-sans text-xs text-[#24211F]/70"
            >
              #{tag}
            </span>
          ))}
        </div>
      </article>

      {/* Related Articles */}
      <section className="mx-auto mt-20 max-w-[1200px] border-t border-[#24211F]/10 px-5 pt-14 sm:px-8">
        <h2 className="font-serif text-2xl font-semibold text-[#24211F]">
          Continue Reading
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {fallbackRelated.map((rel) => (
            <Link
              key={rel.id}
              to={`/journal/${rel.slug}`}
              className="group overflow-hidden rounded-2xl border border-[#24211F]/8 bg-white transition-transform hover:-translate-y-1"
            >
              <img
                src={rel.imageUrl}
                alt={rel.title}
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="p-5">
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-[#254D3D]">
                  {rel.category}
                </p>
                <h3 className="mt-1 font-serif text-lg font-semibold leading-snug text-[#24211F] group-hover:text-[#254D3D]">
                  {rel.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
