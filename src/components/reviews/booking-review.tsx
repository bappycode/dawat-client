import type { BookingDetails } from "@/lib/bookings";
import { ReviewForm } from "./review-form";
import { ReviewItem } from "./review-item";

type BookingReviewProps = { booking: BookingDetails; viewer: "customer" | "manager" | "admin" };

// The review block of a booking page.
// With a review: it is shown (to the customer and to the caterer).
// Without one: only the customer of a completed and paid booking gets the form.
export const BookingReview = ({ booking, viewer }: BookingReviewProps) => {
  if (booking.review) {
    return (
      <section className="space-y-4 rounded-panel border border-line bg-white p-6">
        <h2 className="heading-sans text-lg">{viewer === "customer" ? "Your review" : "Customer review"}</h2>
        <ReviewItem {...booking.review} />
      </section>
    );
  }

  if (viewer === "customer" && booking.status === "completed" && booking.paymentStatus === "paid") {
    return (
      <section className="space-y-4 rounded-panel border border-line bg-white p-6">
        <div>
          <h2 className="heading-sans text-lg">Rate this package</h2>
          <p className="text-sm text-ink-soft">Your review helps other customers choose.</p>
        </div>
        <ReviewForm bookingId={booking.id} />
      </section>
    );
  }

  return null;
};
