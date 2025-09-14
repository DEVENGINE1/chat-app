import { useEffect, useState } from "react";

export default function Chat() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    // Listen for new messages on the "chat" channel
    window.Echo.channel("chat").listen("MessageSent", (e) => {
      console.log("New message:", e.message);
      setMessages((prev) => [...prev, e.message]); // add to state
    });
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">💬 Chat Room</h1>
      <ul className="mt-4 space-y-2">
        {messages.map((msg, i) => (
          <li key={i} className="p-2 border rounded">
            {msg.content}
          </li>
        ))}
      </ul>
    </div>
  );
}
