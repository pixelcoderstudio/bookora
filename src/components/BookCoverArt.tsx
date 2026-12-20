import React from 'react';
import { Book, CoverMotif } from '../types';

interface BookCoverArtProps {
  book: Book;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showShadow?: boolean;
}

const MotifSVG: React.FC<{ motif: CoverMotif; color: string; className?: string }> = ({
  motif,
  color,
  className = 'w-10 h-10',
}) => {
  switch (motif) {
    case 'sunburst':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className}>
          <circle cx="32" cy="32" r="10" fill={color} fillOpacity="0.9" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
            <line
              key={angle}
              x1="32"
              y1="6"
              x2="32"
              y2="16"
              stroke={color}
              strokeWidth="1.75"
              strokeLinecap="round"
              transform={`rotate(${angle} 32 32)`}
            />
          ))}
        </svg>
      );
    case 'crescent':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className}>
          <path
            d="M38 12A20 20 0 1 0 52 44A15 15 0 1 1 38 12Z"
            fill={color}
            fillOpacity="0.9"
          />
          <circle cx="44" cy="20" r="2" fill={color} />
          <circle cx="48" cy="29" r="1.3" fill={color} />
        </svg>
      );
    case 'compass':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className}>
          <circle cx="32" cy="32" r="22" stroke={color} strokeWidth="1.2" />
          <circle cx="32" cy="32" r="15" stroke={color} strokeWidth="0.8" strokeDasharray="2 3" />
          <path d="M32 8L37 32L32 56L27 32L32 8Z" fill={color} fillOpacity="0.85" />
          <path d="M8 32L32 27L56 32L32 37L8 32Z" stroke={color} strokeWidth="1.2" />
        </svg>
      );
    case 'leaf':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className}>
          <path
            d="M32 54C32 54 14 40 16 20C18 10 32 8 32 8C32 8 46 10 48 20C50 40 32 54 32 54Z"
            stroke={color}
            strokeWidth="1.5"
            fill={color}
            fillOpacity="0.14"
          />
          <line x1="32" y1="14" x2="32" y2="54" stroke={color} strokeWidth="1.2" />
          <path d="M32 28L23 22M32 36L41 30M32 42L24 37" stroke={color} strokeWidth="1" />
        </svg>
      );
    case 'arch':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className}>
          <path
            d="M16 54V28C16 19.16 23.16 12 32 12C40.84 12 48 19.16 48 28V54"
            stroke={color}
            strokeWidth="1.6"
          />
          <path
            d="M23 54V30C23 25.03 27.03 21 32 21C36.97 21 41 25.03 41 30V54"
            stroke={color}
            strokeWidth="1.1"
          />
          <circle cx="32" cy="30" r="3" fill={color} />
        </svg>
      );
    case 'diamond':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className}>
          <rect
            x="32"
            y="10"
            width="30"
            height="30"
            transform="rotate(45 32 10)"
            stroke={color}
            strokeWidth="1.4"
          />
          <rect
            x="32"
            y="20"
            width="16"
            height="16"
            transform="rotate(45 32 20)"
            fill={color}
            fillOpacity="0.2"
            stroke={color}
            strokeWidth="1.1"
          />
        </svg>
      );
    case 'wave':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className}>
          {[22, 32, 42].map((y) => (
            <path
              key={y}
              d={`M8 ${y}C16 ${y - 7} 24 ${y + 7} 32 ${y}C40 ${y - 7} 48 ${y + 7} 56 ${y}`}
              stroke={color}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          ))}
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className}>
          <path
            d="M32 8L37 26L56 32L37 38L32 56L27 38L8 32L27 26L32 8Z"
            fill={color}
            fillOpacity="0.88"
          />
        </svg>
      );
    case 'eye':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className}>
          <path
            d="M8 32C14 19 23 14 32 14C41 14 50 19 56 32C50 45 41 50 32 50C23 50 14 45 8 32Z"
            stroke={color}
            strokeWidth="1.5"
          />
          <circle cx="32" cy="32" r="8" stroke={color} strokeWidth="1.4" />
          <circle cx="32" cy="32" r="3" fill={color} />
        </svg>
      );
    case 'feather':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className}>
          <path
            d="M46 12C30 16 18 28 16 48C26 46 42 36 46 12Z"
            stroke={color}
            strokeWidth="1.4"
            fill={color}
            fillOpacity="0.15"
          />
          <line x1="12" y1="54" x2="43" y2="18" stroke={color} strokeWidth="1.3" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className}>
          {[18, 26, 34, 42].map((y, idx) => (
            <line
              key={y}
              x1={12 + idx * 3}
              y1={y}
              x2={52 - idx * 3}
              y2={y}
              stroke={color}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          ))}
        </svg>
      );
  }
};

export const BookCoverArt: React.FC<BookCoverArtProps> = ({
  book,
  size = 'md',
  className = '',
  showShadow = true,
}) => {
  const { bg, accent, text, secondary } = book.palette;
  const compact = size === 'xs' || size === 'sm';
  const titleSizeClass =
    size === 'xs'
      ? 'text-[9px] leading-[1.08]'
      : size === 'sm'
        ? 'text-[11px] leading-[1.12]'
        : size === 'md'
          ? 'text-[15px] leading-[1.12]'
          : size === 'lg'
            ? 'text-[22px] leading-[1.08]'
            : 'text-[26px] leading-[1.06]';

  const authorSizeClass =
    size === 'xs'
      ? 'text-[6px] tracking-[0.14em]'
      : size === 'sm'
        ? 'text-[7px] tracking-[0.15em]'
        : size === 'md'
          ? 'text-[9px] tracking-[0.18em]'
          : 'text-[11px] tracking-[0.2em]';

  const shadowClass = showShadow
    ? size === 'lg' || size === 'xl'
      ? 'book-shadow-lg'
      : 'book-shadow'
    : '';

  // Flagship cover with bespoke generated fine-art illustration
  if (book.coverImage) {
    return (
      <div
        className={`relative aspect-[2/3] w-full overflow-hidden rounded-r-[4px] rounded-l-[2px] select-none ${shadowClass} ${className}`}
        style={{ backgroundColor: bg }}
      >
        {/* Artwork full bleed */}
        <img
          src={book.coverImage}
          alt={`${book.title} by ${book.authorName}`}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Delicate vignette for editorial framing */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(20,18,16,0.42) 0%, rgba(20,18,16,0.0) 34%, rgba(20,18,16,0.05) 60%, rgba(20,18,16,0.68) 100%)',
          }}
        />

        {/* Spine crease highlight */}
        <div className="book-spine-highlight pointer-events-none absolute inset-0" />

        {/* Subtle framed foil border */}
        {!compact && (
          <div className="pointer-events-none absolute inset-[9px] rounded-[2px] border border-white/35" />
        )}

        {/* Top Author Label */}
        <div
          className={`absolute inset-x-0 top-0 flex flex-col items-center ${
            compact ? 'px-2 pt-2.5' : 'px-4 pt-5'
          } text-center`}
        >
          <span
            className={`font-sans uppercase font-medium text-[#FAF7F0] drop-shadow-sm ${authorSizeClass}`}
          >
            {book.authorName}
          </span>
        </div>

        {/* Bottom Title Plaque / Typographic Lockup */}
        <div
          className={`absolute inset-x-0 bottom-0 flex flex-col items-center ${
            compact ? 'px-2 pb-2.5' : 'px-4 pb-6'
          } text-center`}
        >
          {!compact && book.editionLabel && (
            <span className="mb-1.5 inline-block rounded-full border border-white/40 bg-black/25 px-2 py-0.5 font-sans text-[7px] uppercase tracking-[0.18em] text-[#FAF7F0] backdrop-blur-xs">
              {book.editionLabel}
            </span>
          )}
          <h4
            className={`font-serif font-semibold tracking-tight text-[#FAF7F0] drop-shadow-md ${titleSizeClass}`}
          >
            {book.title}
          </h4>
        </div>
      </div>
    );
  }

  // Bespoke clothbound independent press jackets (Penguin Clothbound / Fitzcarraldo aesthetic)
  return (
    <div
      className={`relative aspect-[2/3] w-full overflow-hidden rounded-r-[4px] rounded-l-[2px] select-none linen-texture ${shadowClass} ${className}`}
      style={{ backgroundColor: bg, color: text }}
    >
      {/* Subtle geometric background variation */}
      {book.coverStyle === 'split-duotone' && (
        <div
          className="absolute inset-x-0 bottom-0 h-[44%]"
          style={{ backgroundColor: secondary }}
        />
      )}

      {book.coverStyle === 'editorial-stripe' && (
        <>
          <div
            className="absolute inset-y-0 right-0 w-[14%]"
            style={{ backgroundColor: secondary }}
          />
          <div
            className="absolute inset-x-0 top-[30%] h-[2px] opacity-60"
            style={{ backgroundColor: accent }}
          />
        </>
      )}

      {book.coverStyle === 'arch-window' && (
        <div
          className="absolute inset-x-[14%] bottom-0 top-[46%] rounded-t-full border border-current/25"
          style={{ backgroundColor: secondary }}
        />
      )}

      {book.coverStyle === 'cloth-border' && (
        <>
          <div
            className="absolute inset-[10px] rounded-[2px] border opacity-55"
            style={{ borderColor: accent }}
          />
          {!compact && (
            <div
              className="absolute inset-[14px] rounded-[1px] border opacity-25"
              style={{ borderColor: accent }}
            />
          )}
        </>
      )}

      {book.coverStyle === 'botanical-plate' && (
        <div
          className="absolute inset-[12px] flex flex-col border opacity-85"
          style={{ borderColor: accent }}
        >
          <div
            className="h-full w-full border-b opacity-15"
            style={{ backgroundColor: secondary }}
          />
        </div>
      )}

      {/* Spine crease highlight */}
      <div className="book-spine-highlight pointer-events-none absolute inset-0" />

      {/* Cover Typography & Foil Motif */}
      <div
        className={`relative z-10 flex h-full flex-col items-center justify-between text-center ${
          compact ? 'px-2 py-2.5' : 'px-5 py-6'
        }`}
      >
        <div className="flex flex-col items-center gap-1">
          <span className={`font-sans uppercase font-medium opacity-85 ${authorSizeClass}`}>
            {book.authorName}
          </span>
          {!compact && (
            <div className="h-[1px] w-7 opacity-40" style={{ backgroundColor: accent }} />
          )}
        </div>

        <div className="my-auto flex flex-col items-center gap-2">
          <h4 className={`font-serif font-semibold tracking-tight ${titleSizeClass}`}>
            {book.title}
          </h4>
          {!compact && book.subtitle && size !== 'md' && (
            <p className="max-w-[160px] font-sans text-[10px] italic opacity-75">
              {book.subtitle}
            </p>
          )}
        </div>

        <div className="flex flex-col items-center gap-1.5">
          <MotifSVG
            motif={book.motif}
            color={accent}
            className={
              size === 'xs'
                ? 'h-5 w-5'
                : size === 'sm'
                  ? 'h-7 w-7'
                  : size === 'md'
                    ? 'h-10 w-10'
                    : 'h-14 w-14'
            }
          />
          {!compact && (
            <span className="font-sans text-[7px] uppercase tracking-[0.22em] opacity-65">
              {book.publisher.split(' ')[0]}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
