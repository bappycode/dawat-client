"use client";

import { type FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ApiError } from "@/lib/api-client";
import { sendReview } from "@/lib/reviews";

// The customer picks 1 to 5 stars, may add a comment, and sends it.
// The API checks that the booking is theirs, completed, paid and not reviewed yet.
export const ReviewForm = ({ bookingId }: { bookingId: string }) => {
  const router = useRouter();
  const [rating, setRating] = useState(0); // 0 means "not chosen yet"
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();

    if (rating === 0) {
      toast.error("Choose a rating from 1 to 5 stars");
      return;
    }

    setBusy(true);
    try {
      await sendReview({ bookingId, rating, comment: comment.trim() || undefined });
      toast.success("Thank you for your review");
      router.refresh(); // the page now shows "Your review" instead of this form
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not send your review. Please try again.");
      if (error instanceof ApiError && error.statusCode === 409) router.refresh(); // it was reviewed already
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div role="radiogroup" aria-label="Your rating" className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={rating === star}
            aria-label={`${star} ${star === 1 ? "star" : "stars"}`}
            onClick={() => setRating(star)}
            className="flex size-11 cursor-pointer items-center justify-center rounded-full text-copper outline-none transition-colors hover:bg-mint focus-visible:ring-3 focus-visible:ring-ring/40"
          >
            <Star className="size-7" fill={star <= rating ? "currentColor" : "none"} />
          </button>
        ))}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="review-comment" className="text-sm font-semibold text-ink">
          Comment <span className="font-normal text-ink-soft">(optional)</span>
        </label>
        <Textarea
          id="review-comment"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          maxLength={500}
          rows={4}
          placeholder="How was the food and the service?"
        />
        <p className="text-right text-xs text-muted-foreground">{comment.length}/500</p>
      </div>

      <Button type="submit" variant="action" disabled={busy} className="max-md:h-11">
        {busy ? "Sending..." : "Send review"}
      </Button>
    </form>
  );
};
