import type { ChatMessage } from "../types/chat";

export async function sendChat(
  messages: ChatMessage[],
  documentText: string
) {
  const response = await fetch(
    "http://127.0.0.1:8000/chat",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages,
        document: documentText,
      }),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to connect to backend");
  }

  return await response.json();
}

export async function streamChat(
  messages: ChatMessage[],
  documentText: string,
  onChunk: (chunk: string) => void
) {
  const response = await fetch(
    "http://127.0.0.1:8000/chat-stream",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages,
        document: documentText,
      }),
    }
  );

  if (!response.body) {
    throw new Error("Streaming not supported");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { value, done } = await reader.read();

    if (done) break;

    const chunk = decoder.decode(value);

    onChunk(chunk);
  }
}