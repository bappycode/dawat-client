import { apiFetch } from "@/lib/api-client";

// A package the assistant suggests. Every value on it comes from the database, not from the AI.
export type SuggestedPackage = {
  id: string;
  name: string;
  coverImage: string | null;
  pricePerPerson: number;
  minGuests: number;
  categoryName: string;
  businessName: string;
  guests: number | null; // set when the visitor said a number that is enough for this package
  estimatedTotal: number | null;
};

export type ChatMessage = { role: "user" | "assistant"; text: string; packages?: SuggestedPackage[] };

export const maxQuestionLength = 500;

// Sends the conversation and returns the assistant's answer
export const askAssistant = async (messages: ChatMessage[]): Promise<ChatMessage> => {
  // The API takes the last 10 messages at most, and only their text
  const history = messages.slice(-10).map(({ role, text }) => ({ role, text: text.slice(0, 1500) }));

  const { reply, packages } = await apiFetch<{ reply: string; packages: SuggestedPackage[] }>("/ai/chat", {
    method: "POST",
    body: JSON.stringify({ messages: history }),
  });

  return { role: "assistant", text: reply, packages };
};
