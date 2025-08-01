import React, { useState, useEffect, useRef } from "react";
import { getBotReply } from "../data/questions";
import avatarBot from "../assets/bot-avatar.png"; // 👈 optional image
import avatarUser from "../assets/user-avatar.png"; // 👈 optional image

export default function ChatRoom({ onExit }) {
  const [msgs, setMsgs] = useState([]);
  const [botIndex, setBotIndex] = useState(0);
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [msgs, typing]);

  const send = (e) => {
    e.preventDefault();
    const text = e.target.message.value.trim();
    if (!text) return;

    const timestamp = new Date().toLocaleTimeString();
    setMsgs((prev) => [...prev, { from: "user", text, time: timestamp }]);
    e.target.reset();

    setTyping(true);

    setTimeout(() => {
      const botMsg = getBotReply(text, botIndex);
      botMsg.time = new Date().toLocaleTimeString();
      setMsgs((prev) => [...prev, botMsg]);
      setBotIndex((i) => i + 1);
      setTyping(false);
    }, 1500);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg w-full max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4 text-center text-blue-600 dark:text-blue-300">
        💬 Facebook Messenger Chat
      </h2>
      <div className="h-64 overflow-auto mb-4 space-y-3 bg-gray-100 dark:bg-gray-700 p-3 rounded">
        {msgs.map((m, i) => (
          <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"} items-end gap-2`}>
            {m.from === "bot" && <img src={avatarBot} alt="Bot" className="w-6 h-6 rounded-full" />}
            <div
              className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                m.from === "user"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-300 text-black dark:bg-gray-600 dark:text-white"
              }`}
            >
              <div>{m.text}</div>
              <div className="text-xs text-right mt-1 opacity-60">{m.time}</div>
            </div>
            {m.from === "user" && <img src={avatarUser} alt="You" className="w-6 h-6 rounded-full" />}
          </div>
        ))}

        {typing && (
          <div className="text-sm italic text-gray-500 dark:text-gray-300">Linda is typing...</div>
        )}

        <div ref={bottomRef}></div>
      </div>

      <form onSubmit={send} className="flex">
        <input
          name="message"
          placeholder="Type your reply..."
          className="flex-1 border p-2 rounded-l border-gray-300"
          required
        />
        <button type="submit" className="bg-blue-600 text-white px-4 rounded-r">
          Send
        </button>
      </form>
      <button onClick={onExit} className="mt-4 text-blue-600 hover:underline">
        Exit Chat
      </button>
    </div>
  );
}
