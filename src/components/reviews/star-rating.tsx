import { Star } from "lucide-react";

// Five stars with the first `rating` of them filled. Just a picture: the text label is for screen readers.
export const StarRating = ({ rating, className }: { rating: number; className?: string }) => (
  <span role="img" aria-label={`${rating} out of 5 stars`} className={`inline-flex gap-0.5 text-copper ${className ?? ""}`}>
    {[1, 2, 3, 4, 5].map((star) => (
      <Star key={star} aria-hidden className="size-4" fill={star <= Math.round(rating) ? "currentColor" : "none"} />
    ))}
  </span>
);
