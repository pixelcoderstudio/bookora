import React from 'react';
import { Star, ThumbsUp, CheckCircle2 } from 'lucide-react';
import { Review } from '../types';
import { useStore } from '../context/StoreContext';

interface ReviewCardProps {
  review: Review;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  const { markReviewHelpful } = useStore();

  return (
    <article className="rounded-2xl border border-[#24211F]/8 bg-white p-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5 text-[#E9B94F]">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3.5 w-3.5 ${
                    i < review.rating ? 'fill-current' : 'text-[#24211F]/15'
                  }`}
                />
              ))}
            </div>
            {review.isUserSubmitted && (
              <span className="rounded-full bg-[#254D3D]/10 px-2 py-0.5 font-sans text-[10px] font-semibold text-[#254D3D]">
                Your Review (Demo)
              </span>
            )}
            {review.verifiedPurchase && (
              <span className="inline-flex items-center gap-1 font-sans text-[11px] text-[#254D3D]">
                <CheckCircle2 className="h-3 w-3" />
                Verified Reader
              </span>
            )}
          </div>
          <h4 className="mt-2 font-serif text-lg font-semibold text-[#24211F]">
            {review.title}
          </h4>
        </div>

        <span className="font-sans text-xs text-[#24211F]/45">{review.date}</span>
      </div>

      <p className="mt-3 font-sans text-sm leading-relaxed text-[#24211F]/78">
        {review.comment}
      </p>

      <div className="mt-4 flex items-center justify-between border-t border-[#24211F]/8 pt-3.5 font-sans text-xs">
        <div>
          <span className="font-semibold text-[#24211F]">{review.reviewerName}</span>
          <span className="text-[#24211F]/50"> · {review.reviewerLocation}</span>
        </div>

        <button
          onClick={() => markReviewHelpful(review.id)}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#24211F]/12 px-3 py-1 text-[#24211F]/70 transition-colors hover:border-[#254D3D] hover:text-[#254D3D]"
        >
          <ThumbsUp className="h-3 w-3" />
          Helpful ({review.helpfulCount})
        </button>
      </div>
    </article>
  );
};
