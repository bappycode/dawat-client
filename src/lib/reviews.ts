import { apiFetchWithMeta } from "@/lib/api-client";
import { authFetch } from "@/lib/auth-fetch";

// One review on a package page. Only the first name of the reviewer is public.
export type PackageReview = {
  id: string;
  reviewer: string;
  rating: number;
  comment?: string;
  createdAt: string;
};

export type ReviewsMeta = { total: number; page: number; limit: number; totalPages: number; average: number | null };

// The customer's own review, as it comes with the booking details
export type MyReview = { rating: number; comment?: string; createdAt: string };

export const reviewsShownOnPackagePage = 5;

// The latest reviews of a package (public, so no sign-in needed) with the average rating
export const getPackageReviews = (packageId: string) =>
  apiFetchWithMeta<PackageReview[], ReviewsMeta>(`/packages/${encodeURIComponent(packageId)}/reviews?limit=${reviewsShownOnPackagePage}`);

// The customer sends a rating and an optional comment. Only for client components (it needs the sign-in token).
export const sendReview = (body: { bookingId: string; rating: number; comment?: string }) =>
  authFetch<MyReview>("/reviews", { method: "POST", body: JSON.stringify(body) });
