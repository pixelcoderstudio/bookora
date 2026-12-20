import React from 'react';
import { Link } from 'react-router-dom';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionTo?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionLabel = 'Explore Books',
  actionTo = '/books',
  onAction,
}) => {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center justify-center rounded-3xl border border-[#24211F]/10 bg-white/70 px-8 py-16 text-center">
      {/* Editorial minimalist book stack illustration */}
      <svg
        viewBox="0 0 120 88"
        fill="none"
        className="mb-6 h-20 w-28 text-[#254D3D]"
        aria-hidden="true"
      >
        <rect x="18" y="54" width="84" height="16" rx="3" fill="#F3DAD6" stroke="#24211F" strokeWidth="1.5" />
        <rect x="26" y="36" width="68" height="16" rx="3" fill="#E9B94F" stroke="#24211F" strokeWidth="1.5" />
        <rect x="34" y="18" width="52" height="16" rx="3" fill="#254D3D" stroke="#24211F" strokeWidth="1.5" />
        <line x1="28" y1="62" x2="54" y2="62" stroke="#24211F" strokeWidth="1.2" strokeOpacity="0.4" />
        <line x1="36" y1="44" x2="62" y2="44" stroke="#24211F" strokeWidth="1.2" strokeOpacity="0.4" />
        <circle cx="96" cy="24" r="4" fill="#F07862" />
        <path d="M16 28L20 20L24 28" stroke="#24211F" strokeWidth="1.3" strokeLinecap="round" />
      </svg>

      <h3 className="font-serif text-2xl font-medium text-[#24211F]">{title}</h3>
      <p className="mt-2 font-sans text-sm leading-relaxed text-[#24211F]/65">{description}</p>

      {onAction ? (
        <button
          onClick={onAction}
          className="mt-6 rounded-full bg-[#24211F] px-6 py-3 font-sans text-sm font-medium text-[#FAF7F0] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#254D3D]"
        >
          {actionLabel}
        </button>
      ) : (
        <Link
          to={actionTo}
          className="mt-6 inline-flex items-center rounded-full bg-[#24211F] px-6 py-3 font-sans text-sm font-medium text-[#FAF7F0] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#254D3D]"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
};
