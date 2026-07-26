import { useEffect, useRef } from "react";
import MessageComponent from "./Message";
import type { Message } from "../../types/message";

type ChatWindowProps = {
  messages: Message[];
  isLoading: boolean;
};

function ChatWindow({
  messages,
  isLoading,
}: ChatWindowProps) {
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isLoading]);

  return (
    <section className="chat-window">
      {messages.map((message, index) => (
        <MessageComponent
          key={index}
          sender={message.sender}
          text={message.text}
          isStreaming={
            isLoading &&
            index === messages.length - 1 &&
            message.sender === "ai"
          }
        />
      ))}

      <div ref={chatEndRef}></div>
    </section>
  );
}

export default ChatWindow;