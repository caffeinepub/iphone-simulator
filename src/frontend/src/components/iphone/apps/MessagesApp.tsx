import { useState } from "react";

interface Conversation {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  messages: { from: "me" | "them"; text: string; time: string }[];
}

const CONVERSATIONS: Conversation[] = [
  {
    id: "1",
    name: "Rahul",
    avatar: "🧑",
    lastMessage: "Kya chal raha hai bhai?",
    time: "2m",
    unread: 2,
    messages: [
      { from: "them", text: "Bhai kaise ho?", time: "9:30 AM" },
      { from: "me", text: "Sab badhiya yaar! Aur tu?", time: "9:32 AM" },
      { from: "them", text: "Main bhi theek hun 😄", time: "9:33 AM" },
      { from: "them", text: "Kya chal raha hai bhai?", time: "9:35 AM" },
    ],
  },
  {
    id: "2",
    name: "Priya",
    avatar: "👩",
    lastMessage: "Kal milte hain coffee pe?",
    time: "1h",
    unread: 0,
    messages: [
      { from: "them", text: "Hey! Kaisi ho?", time: "8:00 AM" },
      { from: "me", text: "Bilkul theek! Tum batao?", time: "8:05 AM" },
      { from: "them", text: "Kal milte hain coffee pe?", time: "8:10 AM" },
    ],
  },
  {
    id: "3",
    name: "Amit",
    avatar: "🧔",
    lastMessage: "Game khelna hai aaj? 🎮",
    time: "3h",
    unread: 1,
    messages: [
      { from: "them", text: "Bhai new game aaya hai!", time: "6:00 AM" },
      { from: "me", text: "Kaunsa?", time: "6:15 AM" },
      { from: "them", text: "Game khelna hai aaj? 🎮", time: "7:00 AM" },
    ],
  },
  {
    id: "4",
    name: "Sunita",
    avatar: "👩‍🦱",
    lastMessage: "Birthday party Saturday hai 🎉",
    time: "Yesterday",
    unread: 0,
    messages: [
      {
        from: "them",
        text: "Birthday party Saturday hai 🎉",
        time: "Yesterday",
      },
      { from: "me", text: "Zaroor aaunga!", time: "Yesterday" },
    ],
  },
];

export function MessagesApp() {
  const [selectedConv, setSelectedConv] = useState<Conversation | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [chats, setChats] = useState(CONVERSATIONS);

  const sendMessage = () => {
    if (!newMessage.trim() || !selectedConv) return;
    setChats((prev) =>
      prev.map((c) =>
        c.id === selectedConv.id
          ? {
              ...c,
              messages: [
                ...c.messages,
                {
                  from: "me" as const,
                  text: newMessage,
                  time: new Date().toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                  }),
                },
              ],
              lastMessage: newMessage,
            }
          : c,
      ),
    );
    setNewMessage("");
  };

  if (selectedConv) {
    const conv = chats.find((c) => c.id === selectedConv.id) || selectedConv;
    return (
      <div className="flex flex-col h-full" style={{ background: "#000" }}>
        {/* Header */}
        <div
          className="flex items-center gap-3 px-4 pt-14 pb-3"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}
        >
          <button
            type="button"
            onClick={() => setSelectedConv(null)}
            className="text-blue-400 font-medium"
          >
            ← Back
          </button>
          <div className="flex-1 flex flex-col items-center">
            <span style={{ fontSize: "32px" }}>{conv.avatar}</span>
            <span className="text-white font-semibold text-sm">
              {conv.name}
            </span>
          </div>
          <button type="button" className="text-blue-400" aria-label="FaceTime">
            📹
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3 scrollbar-hide">
          {conv.messages.map((msg, i) => (
            <div
              // biome-ignore lint/suspicious/noArrayIndexKey: message list index is stable
              key={i}
              className={`flex ${msg.from === "me" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`px-4 py-2 max-w-[75%] text-white text-sm ${
                  msg.from === "me"
                    ? "chat-bubble-sent"
                    : "chat-bubble-received"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div
          className="flex items-center gap-2 px-4 py-3"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingBottom: "28px",
          }}
        >
          <button
            type="button"
            className="text-blue-400 text-xl"
            aria-label="Attachments"
          >
            +
          </button>
          <div className="flex-1 flex items-center ios-glass rounded-full px-4 py-2">
            <input
              className="flex-1 bg-transparent text-white text-sm outline-none placeholder-white/40"
              placeholder="iMessage"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
          </div>
          {newMessage ? (
            <button
              type="button"
              className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm"
              onClick={sendMessage}
              aria-label="Send"
            >
              ↑
            </button>
          ) : (
            <button
              type="button"
              className="text-blue-400 text-xl"
              aria-label="Voice message"
            >
              🎤
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full" style={{ background: "#000" }}>
      {/* Header */}
      <div
        className="px-5 pt-14 pb-3"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}
      >
        <div className="flex items-center justify-between mb-2">
          <button type="button" className="text-blue-400">
            Edit
          </button>
          <h1 className="text-white font-bold text-xl">Messages</h1>
          <button
            type="button"
            className="text-blue-400 text-2xl"
            aria-label="New message"
          >
            ✏️
          </button>
        </div>
        <div className="ios-glass rounded-xl flex items-center gap-2 px-3 py-2 mt-2">
          <span className="text-white opacity-40">🔍</span>
          <span className="text-white opacity-40 text-sm">Search</span>
        </div>
      </div>

      {/* Conversation list */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        {chats.map((conv) => (
          <button
            type="button"
            key={conv.id}
            className="w-full flex items-center gap-3 px-5 py-3 active:bg-white/5"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
            onClick={() => setSelectedConv(conv)}
          >
            <div className="relative">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-3xl"
                style={{ background: "rgba(255,255,255,0.1)" }}
              >
                {conv.avatar}
              </div>
              {conv.unread > 0 && (
                <div className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-[10px] font-bold">
                  {conv.unread}
                </div>
              )}
            </div>
            <div className="flex-1 text-left">
              <div className="flex items-center justify-between">
                <span className="text-white font-semibold text-sm">
                  {conv.name}
                </span>
                <span className="text-white opacity-40 text-xs">
                  {conv.time}
                </span>
              </div>
              <p className="text-white opacity-50 text-sm truncate mt-0.5">
                {conv.lastMessage}
              </p>
            </div>
            <span className="text-white opacity-20 text-xs">›</span>
          </button>
        ))}
      </div>
    </div>
  );
}
