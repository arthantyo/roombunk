import { useEffect, useMemo, useState } from "react";
import { getMyReservations } from "@/api/reservations";
import { ReviewPrompt } from "./components/ReviewPrompt";
import { useQuery } from "@tanstack/react-query";
import { Inbox } from "@/messages/Inbox";
import type { Conversation } from "@/messages/types";

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export default function GuestMessages() {
  const [currentTime, setCurrentTime] = useState(() => Date.now());

  useEffect(() => {
    const intervalId = window.setInterval(
      () => setCurrentTime(Date.now()),
      30_000,
    );
    return () => window.clearInterval(intervalId);
  }, []);

  const reservationsQuery = useQuery({
    queryKey: ["my-reservations"],
    queryFn: getMyReservations,
  });

  const conversations = useMemo<Conversation[]>(
    () =>
      (reservationsQuery.data ?? []).map((reservation) => ({
        id: String(reservation.id),
        listingId: reservation.listing.id,
        checkOutDate: reservation.checkOutDate,
        title: `${reservation.listing.title}`,
        dates: `${formatDate(reservation.checkInDate)} - ${formatDate(reservation.checkOutDate)}`,
        checkInTime: reservation.listing.checkInTime,
        checkOutTime: reservation.listing.checkOutTime,
        preview: reservation.status.toLowerCase(),
        avatar: "/images/apartment-stock.png",
        reservationStatus: reservation.status,
      })),
    [reservationsQuery.data],
  );

  function renderPrompt(selectedConversation: Conversation) {
    const checkoutAt = selectedConversation.checkOutDate
      ? new Date(
          `${selectedConversation.checkOutDate}T${selectedConversation.checkOutTime}`,
        ).getTime()
      : Number.POSITIVE_INFINITY;
    const canReview =
      (selectedConversation.reservationStatus === "CONFIRMED" ||
        selectedConversation.reservationStatus === "FINISHED") &&
      currentTime >= checkoutAt;

    if (!canReview || selectedConversation.listingId === undefined) return null;
    return (
      <ReviewPrompt
        listingId={selectedConversation.listingId}
        listingTitle={selectedConversation.title}
      />
    );
  }

  return (
    <Inbox
      role="guest"
      conversations={conversations}
      isLoading={reservationsQuery.isLoading}
      hasError={!!reservationsQuery.error}
      renderPrompt={renderPrompt}
    />
  );
}
