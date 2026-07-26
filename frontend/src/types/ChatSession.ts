import type { Message } from "./message";
import type { ChatMessage } from "./chat";

export type ChatSession = {
  id: string;
  title: string;
  messages: Message[];
  history: ChatMessage[];
};