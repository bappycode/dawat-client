import { formatEventDate } from "@/lib/format";
import { StarRating } from "./star-rating";

type ReviewItemProps = { reviewer?: string; rating: number; comment?: string; createdAt: string };

// One review: who, when, the stars and the comment. Used for the public list and for "Your review".
export const ReviewItem = ({ reviewer, rating, comment, createdAt }: ReviewItemProps) => (
  <div className="space-y-2">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-3">
        <StarRating rating={rating} />
        {reviewer && <span className="font-semibold text-ink">{reviewer}</span>}
      </div>
      <time dateTime={createdAt} className="text-xs text-muted-foreground">
        {formatEventDate(createdAt)}
      </time>
    </div>
    {comment && <p className="whitespace-pre-line text-sm text-ink-soft">{comment}</p>}
  </div>
);
