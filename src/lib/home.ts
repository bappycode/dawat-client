import { cache } from "react";
import { apiFetch } from "@/lib/api-client";
import { getPackages } from "@/lib/packages";

export type LatestReview = {
  id: string;
  reviewer: string;
  rating: number;
  comment: string;
  createdAt: string;
  packageName: string;
};

// The home page must still open when the API is down, so these give null instead of failing.
// `cache` lets the hero and the featured section share ONE API call.
export const getFeaturedPackages = cache(() =>
  getPackages("?sort=featured&limit=4")
    .then(({ data }) => data)
    .catch(() => null),
);

export const getLatestReviews = () => apiFetch<LatestReview[]>("/reviews/latest").catch(() => null);
