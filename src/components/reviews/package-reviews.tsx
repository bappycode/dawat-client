import { getPackageReviews, reviewsShownOnPackagePage } from "@/lib/reviews";
import { ReviewItem } from "./review-item";
import { StarRating } from "./star-rating";

// The reviews section of a package page: the average, then the latest few reviews
export const PackageReviews = async ({ packageId }: { packageId: string }) => {
  const result = await getPackageReviews(packageId).catch(() => null); // reviews are extra: if they fail, the rest of the page still shows

  return (
    <div>
      <h2 className="heading-sans text-2xl">Reviews</h2>

      {!result ? (
        <p className="mt-3 text-ink-soft">Reviews could not be loaded right now.</p>
      ) : result.data.length === 0 ? (
        <p className="mt-3 rounded-card bg-sand p-5 text-ink-soft">No reviews yet. Customers can review a package after their event is completed and paid.</p>
      ) : (
        <>
          <p className="mt-3 flex items-center gap-3">
            <StarRating rating={result.meta.average ?? 0} />
            <span className="font-semibold text-ink">{result.meta.average?.toFixed(1)}</span>
            <span className="text-sm text-ink-soft">
              ({result.meta.total} {result.meta.total === 1 ? "review" : "reviews"})
            </span>
          </p>

          <ul className="mt-5 divide-y divide-line rounded-card border border-line bg-white">
            {result.data.map((review) => (
              <li key={review.id} className="p-5">
                <ReviewItem {...review} />
              </li>
            ))}
          </ul>

          {result.meta.total > reviewsShownOnPackagePage && (
            <p className="mt-3 text-sm text-ink-soft">
              Showing the latest {reviewsShownOnPackagePage} of {result.meta.total} reviews.
            </p>
          )}
        </>
      )}
    </div>
  );
};
