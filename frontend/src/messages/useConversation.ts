import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getReservationMessages, sendMessage } from "@/api/messages";
import { useAuth } from "@/auth/useAuth";
import type { Conversation, Message } from "./types";

export function useConversation(role: Message["sender"]) {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [selectedConversation, setSelectedConversation] =
    useState<Conversation | null>(null);
  const [message, setMessage] = useState("");

  const reservationId = selectedConversation
    ? Number(selectedConversation.id)
    : null;
  const messagesQuery = useQuery({
    queryKey: ["messages", reservationId],
    queryFn: () => getReservationMessages(reservationId as number),
    enabled: reservationId !== null,
  });

  const sendMutation = useMutation({
    mutationFn: (content: string) =>
      sendMessage({ reservationId: reservationId as number, content }),
    onSuccess: () => {
      setMessage("");
      queryClient.invalidateQueries({ queryKey: ["messages", reservationId] });
      if (role === "host") {
        queryClient.invalidateQueries({ queryKey: ["conversations"] });
      }
    },
  });

  const otherRole = role === "host" ? "guest" : "host";
  const messages: Message[] = (messagesQuery.data ?? []).map((item) => ({
    id: String(item.id),
    sender: item.userId === user?.userId ? role : otherRole,
    text: item.content,
    time: new Date(item.createdAt).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
  }));

  function handleSend() {
    const content = message.trim();
    if (!content || reservationId === null || sendMutation.isPending) return;
    sendMutation.mutate(content);
  }

  return {
    selectedConversation,
    setSelectedConversation,
    messages,
    isLoading: messagesQuery.isLoading,
    error: messagesQuery.error,
    message,
    setMessage,
    handleSend,
  };
}
