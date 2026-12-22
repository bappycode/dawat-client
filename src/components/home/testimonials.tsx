import { Reveal } from "@/components/marketing/reveal";
import { SectionTitle } from "@/components/marketing/section-title";
import { ReviewItem } from "@/components/reviews/review-item";
import { getLatestReviews } from "@/lib/home";

// Only real reviews are shown. With none yet, we say so.
export const Testimonials = async () => {
  const reviews = await getLatestReviews();

  return (
    <Reveal className="mx-auto w-full max-w-6xl px-6">
      <SectionTitle eyebrow="Testimonials" title="What our" accent="guests say" />
      {reviews?.length ? (
        <ul className="mt-6 grid gap-4 lg:grid-cols-3">
          {reviews.map((review) => (
            <li key={review.id} className="space-y-3 rounded-card border border-line bg-white p-5">
              <ReviewItem {...review} />
              <p className="text-xs font-semibold text-emerald">{review.packageName}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 rounded-card border border-line bg-white p-8 text-center text-muted-foreground">
          No reviews yet. They appear here after customers have had their events.
        </p>
      )}
    </Reveal>
  );
};
