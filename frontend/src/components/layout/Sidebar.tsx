import { useState } from "react";
import {
  Search,
  Trash2,
  Bot,
  Plus,
  User,
  Circle,
} from "lucide-react";

import type { ChatSession } from "../../types/ChatSession";

type SidebarProps = {
  onNewChat: () => void;
  chatSessions: ChatSession[];
  activeChatId: string;
  onSelectChat: (id: string) => void;
  onDeleteChat: (id: string) => void;
  onRenameChat: (
    id: string,
    title: string
  ) => void;
};

function Sidebar({
  onNewChat,
  chatSessions,
  activeChatId,
  onSelectChat,
  onDeleteChat,
  onRenameChat,
}: SidebarProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const [editingId, setEditingId] =
    useState<string | null>(null);

  const [editedTitle, setEditedTitle] =
    useState("");

  const filteredChats = chatSessions.filter((chat) =>
    chat.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <aside className="sidebar">

      {/* ULTRON HEADER */}

      <div className="sidebar-header">

        <div className="logo-circle">
          <Bot size={34} />
        </div>

        <h2>ULTRON AI</h2>

        <p>AI Operating System</p>

        <div className="status">

          <Circle
            size={10}
            fill="#00ff88"
            color="#00ff88"
          />

          Online

        </div>

      </div>

      {/* NEW CHAT */}

      <button
        className="new-chat"
        onClick={onNewChat}
      >
        <Plus size={18} />

        New Conversation
      </button>

      {/* SEARCH */}

      <div className="search-box">

        <Search size={18} />

        <input
          type="text"
          placeholder="Search conversations..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(e.target.value)
          }
        />

      </div>

      <h3 className="recent-title">
        Recent Conversations
      </h3>

      {/* CHAT LIST */}

      <ul className="chat-list">

        {filteredChats.length === 0 ? (

          <p className="no-chat">
            No conversations found
          </p>

        ) : (

          filteredChats.map((chat) => (

            <li
              key={chat.id}
              className={
                activeChatId === chat.id
                  ? "active-chat"
                  : ""
              }
            >

              {editingId === chat.id ? (

                <input
                  autoFocus
                  value={editedTitle}
                  onChange={(e) =>
                    setEditedTitle(
                      e.target.value
                    )
                  }
                  onBlur={() => {

                    onRenameChat(
                      chat.id,
                      editedTitle.trim() ||
                        chat.title
                    );

                    setEditingId(null);

                  }}
                  onKeyDown={(e) => {

                    if (e.key === "Enter") {

                      onRenameChat(
                        chat.id,
                        editedTitle.trim() ||
                          chat.title
                      );

                      setEditingId(null);

                    }

                  }}
                />

              ) : (

                <span
                  className="chat-title"
                  onClick={() =>
                    onSelectChat(chat.id)
                  }
                  onDoubleClick={() => {

                    setEditingId(chat.id);

                    setEditedTitle(chat.title);

                  }}
                >
                  💬 {chat.title}
                </span>

              )}

              <Trash2
                size={16}
                className="delete-chat"
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteChat(chat.id);
                }}
              />

            </li>

          ))

        )}

      </ul>

      {/* USER */}

      <div className="sidebar-footer">

        <User size={24} />

        <div>

          <strong>Aryan</strong>

          <small>Free Plan</small>

        </div>

      </div>

    </aside>
  );
}

export default Sidebar;