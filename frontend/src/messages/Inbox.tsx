import type { ReactNode } from "react";
import { Alert, Box, CircularProgress } from "@mui/material";
import { ConversationHeader } from "./components/ConversationHeader";
import { MessageComposer } from "./components/MessageComposer";
import { MessageList } from "./components/MessageList";
import { MessagesSidebar } from "./components/MessageSidebar";
import type { Conversation, Message } from "./types";
import { useConversation } from "./useConversation";

type InboxProps = {
  role: Message["sender"];
  conversations: Conversation[];
  isLoading: boolean;
  hasError: boolean;
  renderPrompt?: (conversation: Conversation) => ReactNode;
};

export function Inbox({
  role,
  conversations,
  isLoading,
  hasError,
  renderPrompt,
}: InboxProps) {
  const {
    selectedConversation,
    setSelectedConversation,
    messages,
    isLoading: loadingMessages,
    error: messagesError,
    message,
    setMessage,
    handleSend,
  } = useConversation(role);

  if (isLoading) {
    return <CircularProgress sx={{ display: "block", mx: "auto", mt: 8 }} />;
  }

  if (hasError) {
    return <Alert severity="error">Unable to load your conversations.</Alert>;
  }

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "420px minmax(0, 1fr)" },
        width: "100%",
        height: { xs: "calc(100vh - 84px - 72px)", md: "calc(100vh - 65px)" },
        overflow: "hidden",
        px: { xs: 0, md: 4 },
      }}
    >
      <Box
        sx={{
          display: { xs: selectedConversation ? "none" : "block", md: "block" },
          minHeight: 0,
          overflow: "hidden",
        }}
      >
        <MessagesSidebar
          conversations={conversations}
          selectedConversation={selectedConversation}
          onSelect={setSelectedConversation}
        />
      </Box>

      {selectedConversation ? (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
            overflow: role === "host" ? "hidden" : undefined,
            minHeight: 0,
          }}
        >
          <ConversationHeader
            conversation={selectedConversation}
            onBack={() => setSelectedConversation(null)}
          />
          {loadingMessages ? (
            <CircularProgress sx={{ m: "auto" }} />
          ) : messagesError ? (
            <Alert severity="error" sx={{ m: 2 }}>
              Unable to load messages.
            </Alert>
          ) : (
            <MessageList
              messages={messages}
              currentUserRole={role}
              reservationStatus={selectedConversation.reservationStatus}
            />
          )}
          {renderPrompt?.(selectedConversation)}
          <MessageComposer
            value={message}
            onChange={setMessage}
            onSend={handleSend}
          />
        </Box>
      ) : null}
    </Box>
  );
}
