"use client";

import { MessageCircle, X } from "lucide-react";
import { Dialog } from "radix-ui";
import { useState } from "react";
import { ApiError } from "@/lib/api-client";
import { askAssistant, type ChatMessage } from "@/lib/assistant";
import { AssistantChat } from "./assistant-chat";

// The floating button and the chat panel it opens
export const AssistantWidget = () => {
  // The conversation is kept here, so it stays when the panel is closed or another public page is opened
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isWaiting, setIsWaiting] = useState(false);
  const [error, setError] = useState("");

  const getAnswer = async (conversation: ChatMessage[]) => {
    setMessages(conversation);
    setError("");
    setIsWaiting(true);
    try {
      const answer = await askAssistant(conversation);
      setMessages([...conversation, answer]);
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : "Something went wrong. Please try again.");
    } finally {
      setIsWaiting(false);
    }
  };

  return (
    <Dialog.Root>
      <Dialog.Trigger
        aria-label="Ask Dawat Assistant"
        className="btn-brand fixed right-4 bottom-4 z-40 flex size-14 items-center justify-center gap-2 rounded-full text-sm font-semibold outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:right-6 sm:bottom-6 sm:w-auto sm:px-6"
      >
        <MessageCircle className="size-6" />
        <span className="hidden sm:inline">Ask Dawat Assistant</span>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-emerald-darkest/40" />
        {/* Phone: a sheet from the bottom. Larger screens: a panel in the bottom right corner. */}
        <Dialog.Content className="fixed inset-x-0 bottom-0 z-50 flex h-[85dvh] flex-col overflow-hidden rounded-t-panel bg-white shadow-lg outline-none sm:inset-x-auto sm:right-6 sm:bottom-6 sm:h-[38rem] sm:max-h-[calc(100dvh-3rem)] sm:w-[25rem] sm:rounded-panel">
          <header className="flex items-center justify-between gap-3 border-b border-line py-3 pr-3 pl-5">
            <div>
              <Dialog.Title className="heading-sans text-lg">Dawat Assistant</Dialog.Title>
              <Dialog.Description className="text-xs text-muted-foreground">Finds packages and answers booking questions</Dialog.Description>
            </div>
            <Dialog.Close aria-label="Close the chat" className="flex size-11 items-center justify-center rounded-full text-ink hover:bg-mint">
              <X className="size-5" />
            </Dialog.Close>
          </header>

          <AssistantChat
            messages={messages}
            isWaiting={isWaiting}
            error={error}
            onSend={(text) => getAnswer([...messages, { role: "user", text }])}
            onRetry={() => getAnswer(messages)}
          />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
