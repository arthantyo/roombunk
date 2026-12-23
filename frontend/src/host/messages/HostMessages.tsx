import { getConversations } from "@/api/messages";
import { useQuery } from "@tanstack/react-query";
import { Inbox } from "@/messages/Inbox";
import type { Conversation } from "@/messages/types";

export default function HostMessages() {
  const conversationsQuery = useQuery({
    queryKey: ["conversations"],
    queryFn: getConversations,
  });

  const conversations: Conversation[] = (conversationsQuery.data ?? []).map(
    (conversation) => ({
      id: String(conversation.reservationId),
      title: conversation.otherUsername,
      propertyName: conversation.listingTitle,
      preview: conversation.lastMessage ?? "",
      dates: conversation.lastMessageAt
        ? new Date(conversation.lastMessageAt).toLocaleDateString()
        : "No messages yet",
      checkInTime: conversation.checkInTime,
      checkOutTime: conversation.checkOutTime,
      avatar: "/images/apartment-stock.png",
      reservationStatus: conversation.reservationStatus,
    }),
  );

  return (
    <Inbox
      role="host"
      conversations={conversations}
      isLoading={conversationsQuery.isLoading}
      hasError={!!conversationsQuery.error}
    />
  );
}
