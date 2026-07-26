import { useEffect, useState } from "react";

import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import ChatWindow from "../components/chat/ChatWindow";
import ChatInput from "../components/chat/ChatInput";
import ExportMenu from "../components/chat/ExportMenu";

import type { Message } from "../types/message";
import type { ChatMessage } from "../types/chat";
import type { ChatSession } from "../types/ChatSession";

import { streamChat } from "../services/chatService";
import { generateChatTitle } from "../utils/generateChatTitle";

// Initial UI Messages
const initialMessages: Message[] = [
  {
    sender: "ai",
    text: "Hello Aryan! I'm ULTRON AI.",
  },
  {
    sender: "user",
    text: "Hi ULTRON!",
  },
  {
    sender: "ai",
    text: "How can I help you today?",
  },
];

// Initial AI Conversation History
const initialChatHistory: ChatMessage[] = [
  {
    role: "assistant",
    content: "Hello Aryan! I'm ULTRON AI.",
  },
  {
    role: "user",
    content: "Hi ULTRON!",
  },
  {
    role: "assistant",
    content: "How can I help you today?",
  },
];

// First Chat Session
const firstSession: ChatSession = {
  id: crypto.randomUUID(),
  title: "New Chat",
  messages: initialMessages,
  history: initialChatHistory,
};

function DashboardLayout() {
  const [isLoading, setIsLoading] = useState(false);
  const [documentText, setDocumentText] = useState("");

  const [chatSessions, setChatSessions] = useState<ChatSession[]>(() => {
    const saved = localStorage.getItem("chatSessions");

    return saved ? JSON.parse(saved) : [firstSession];
  });

  const [activeChatId, setActiveChatId] = useState(() => {
    const saved = localStorage.getItem("activeChatId");

    return saved ?? chatSessions[0].id;
  });

  const activeChat =
  chatSessions.find(
    (chat) => chat.id === activeChatId
  ) ?? firstSession;

  function updateActiveSession(
    updater: (session: ChatSession) => ChatSession
  ) {
    setChatSessions((previousSessions) =>
      previousSessions.map((session) =>
        session.id === activeChatId
          ? updater(session)
          : session
      )
    );
  }

  useEffect(() => {
    localStorage.setItem(
      "chatSessions",
      JSON.stringify(chatSessions)
    );
  }, [chatSessions]);

  useEffect(() => {
  localStorage.setItem(
    "activeChatId",
    activeChatId
  );
}, [activeChatId]);

  async function sendMessage(text: string) {
    if (text.trim() === "") return;

    const title = generateChatTitle(text);

    const updatedHistory: ChatMessage[] = [
      ...(activeChat?.history ?? []),
      {
        role: "user",
        content: text,
      },
    ];

    // Add user message
    updateActiveSession((session) => ({
      ...session,

      title:
        session.title === "New Chat"
          ? title
          : session.title,

      messages: [
        ...session.messages,
        {
          sender: "user",
          text,
        },
      ],

      history: updatedHistory,
    }));

    setIsLoading(true);

    try {
      let aiResponse = "";

// Add an empty AI message first
      updateActiveSession((session) => ({
       ...session,
      messages: [
        ...session.messages,
    {
          sender: "ai",
          text: "",
    },
  ],
}));

    await streamChat(
      updatedHistory,
      documentText,
      (chunk) => {
        aiResponse += chunk;

       updateActiveSession((session) => {
         const messages = [...session.messages];

          messages[messages.length - 1] = {
            sender: "ai",
            text: aiResponse,
      };

          return {
            ...session,
            messages,
      };
    });
  }
);

// Save the completed response in history
updateActiveSession((session) => ({
  ...session,
  history: [
    ...session.history,
    {
      role: "assistant",
      content: aiResponse,
    },
  ],
}));
    } catch (error) {
      console.error(error);

      updateActiveSession((session) => ({
        ...session,

        messages: [
          ...session.messages,
          {
            sender: "ai",
            text:
              "Sorry! I couldn't connect to the backend.",
          },
        ],

        history: [
          ...session.history,
          {
            role: "assistant",
            content:
              "Sorry! I couldn't connect to the backend.",
          },
        ],
      }));
    } finally {
      setIsLoading(false);
    }
  }

  function newChat() {
    const newSession: ChatSession = {
      id: crypto.randomUUID(),
      title: "New Chat",
      messages: initialMessages,
      history: initialChatHistory,
    };

    setChatSessions((previous) => [
      ...previous,
      newSession,
    ]);

    setActiveChatId(newSession.id);
    setDocumentText("");
    setIsLoading(false);
  
  }

  function renameChat(chatId: string, newTitle: string) {
    setChatSessions((previous) =>
      previous.map((chat) =>
        chat.id === chatId
          ? {
             ...chat,
             title: newTitle,
          }
        : chat
    )
  );
}

function deleteChat(chatId: string) {
  // Don't delete the last chat

  if (chatSessions.length === 1) {
    return;
  }

  const remainingChats = chatSessions.filter(
    (chat) => chat.id !== chatId
  );

  setChatSessions(remainingChats);

  // If the deleted chat was active,
  // select the first remaining chat.
  if (activeChatId === chatId) {
    setActiveChatId(remainingChats[0].id);
    setDocumentText("");
  }
}

  return (
    <div>
      <Navbar />

      <div className="dashboard">
        <Sidebar
          onNewChat={newChat}
          chatSessions={chatSessions}
          activeChatId={activeChatId}
          onSelectChat={setActiveChatId}
          onDeleteChat={deleteChat}
          onRenameChat={renameChat}
        />

        <main className="chat-area">
          <ExportMenu
            messages={activeChat?.messages ?? []}
/>
          <ChatWindow
            messages={activeChat?.messages ?? []}
            isLoading={isLoading}
          />

          <ChatInput
            onSend={sendMessage}
            isLoading={isLoading}
            setDocumentText={setDocumentText}
          />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;