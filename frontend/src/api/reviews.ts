import { apiFetch } from "./client";
import type { ReviewDto } from "./types";

export type CreateReviewRequest = {
  listingId: number;
  content: string;
  overallRating: number;
  cleanliness: number;
  accuracy: number;
  checkIn: number;
  communication: number;
  location: number;
  valueForMoney: number;
};

export function getReviewsByListingId(listingId: number | string) {
  return apiFetch<ReviewDto[]>(`/reviews/listing/${listingId}`);
}

export function createReview(request: CreateReviewRequest) {
  return apiFetch<ReviewDto>("/reviews", {
    method: "POST",
    body: JSON.stringify(request),
  });
}
