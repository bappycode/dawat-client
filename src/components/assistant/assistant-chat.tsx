import { SendHorizontal } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { type ChatMessage, maxQuestionLength } from "@/lib/assistant";
import { AssistantPackageCard } from "./assistant-package-card";

const suggestions = ["Food for a wedding with 100 guests", "Something under ৳500 per person", "How do booking and payment work?"];

const assistantBubble = "w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-mint px-4 py-2.5 text-sm whitespace-pre-line text-ink";
const userBubble = "btn-brand ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md px-4 py-2.5 text-sm break-words";

type AssistantChatProps = {
  messages: ChatMessage[];
  isWaiting: boolean;
  error: string;
  onSend: (text: string) => void;
  onRetry: () => void;
};

// The messages and the box to type in
export const AssistantChat = ({ messages, isWaiting, error, onSend, onRetry }: AssistantChatProps) => {
  const [draft, setDraft] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  // Keeps the newest message in view
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, isWaiting, error]);

  const send = (text: string) => {
    if (!text.trim() || isWaiting) return;
    setDraft("");
    onSend(text.trim());
  };

  return (
    <>
      <div role="log" aria-label="Conversation" className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-4">
        <p className={assistantBubble}>Hi! Tell me the occasion, how many guests and your budget per person, and I will suggest real packages.</p>

        {messages.length === 0 && (
          <div className="flex flex-col items-start gap-2">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => send(suggestion)}
                className="min-h-11 rounded-full border border-sand-line bg-white px-4 text-left text-sm text-emerald hover:bg-mint"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}

        {messages.map((message, index) => (
          <div key={index} className="space-y-2">
            <p className={message.role === "user" ? userBubble : assistantBubble}>{message.text}</p>
            {message.packages?.map((item) => <AssistantPackageCard key={item.id} item={item} />)}
          </div>
        ))}

        {isWaiting && (
          <p role="status" className={`${assistantBubble} flex items-center gap-1 py-4`}>
            <span className="sr-only">Dawat Assistant is typing</span>
            {["0ms", "150ms", "300ms"].map((delay) => (
              <span key={delay} className="size-2 animate-bounce rounded-full bg-emerald" style={{ animationDelay: delay }} />
            ))}
          </p>
        )}

        {error && (
          <div role="alert" className="rounded-2xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
            <p>{error}</p>
            <Button variant="outline" size="sm" className="mt-2 h-11" onClick={onRetry}>
              Try again
            </Button>
          </div>
        )}

        <div ref={endRef} />
      </div>

      <form
        className="border-t border-line p-3"
        onSubmit={(event) => {
          event.preventDefault();
          send(draft);
        }}
      >
        <div className="flex gap-2">
          <Input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={maxQuestionLength}
            aria-label="Your message"
            placeholder="Type your question"
            autoComplete="off"
            className="text-base sm:text-sm"
          />
          <Button type="submit" size="icon" aria-label="Send" disabled={!draft.trim() || isWaiting}>
            <SendHorizontal />
          </Button>
        </div>
        <p className="mt-2 text-center text-xs text-muted-foreground">AI answers can be wrong. Don&apos;t share personal details.</p>
      </form>
    </>
  );
};
