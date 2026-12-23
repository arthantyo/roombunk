import { apiFetch } from "./client";
import type { ListingDto, PageResponse } from "./types";

export type CreateListingRequest = Omit<ListingDto, "id">;

export type ListingSearchParams = {
  destination?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  rooms?: number;
  pets?: boolean;
  page?: number;
};

export function getListings(params: ListingSearchParams = {}) {
  const searchParams = new URLSearchParams();

  if (params.destination) searchParams.set("destination", params.destination);
  if (params.checkIn && params.checkOut) {
    searchParams.set("checkIn", params.checkIn);
    searchParams.set("checkOut", params.checkOut);
  }
  if (params.guests !== undefined)
    searchParams.set("guests", String(params.guests));
  if (params.rooms !== undefined)
    searchParams.set("rooms", String(params.rooms));
  if (params.pets !== undefined)
    searchParams.set("pets", String(params.pets));
  if (params.page !== undefined) searchParams.set("page", String(params.page));

  const query = searchParams.toString();
  return apiFetch<PageResponse<ListingDto>>(
    `/listings${query ? `?${query}` : ""}`,
  );
}

export function getListingById(id: number | string) {
  return apiFetch<ListingDto>(`/listings/${id}`);
}

export function createListing(listing: CreateListingRequest) {
  return apiFetch<ListingDto>("/listings", {
    method: "POST",
    body: JSON.stringify(listing),
  });
}

export function updateListing(
  id: number | string,
  listing: Partial<CreateListingRequest>,
) {
  return apiFetch<ListingDto>(`/listings/${id}`, {
    method: "PUT",
    body: JSON.stringify(listing),
  });
}

export function deleteListing(id: number | string) {
  return apiFetch<void>(`/listings/${id}`, { method: "DELETE" });
}
