import { useState, useEffect } from "react";
import { usePage, router } from "@inertiajs/react";

export default function Chat({ messages }) {
    const { auth } = usePage().props;
    const [message, setMessage] = useState("");
    const [chatMessages, setChatMessages] = useState(messages);

    useEffect(() => {
        window.Echo.channel("chat").listen("MessageSent", (e) => {
            setChatMessages((prev) => [...prev, e.message]);
        });
    }, []);

    const sendMessage = (e) => {
        e.preventDefault();
        router.post("/chat", { message }, {
            onSuccess: () => setMessage(""),
        });
    };

    return (
        <div className="p-6">
            <h1 className="text-xl font-bold mb-4">Chat Room</h1>
            <div className="border p-4 h-80 overflow-y-scroll bg-gray-50">
                {chatMessages.map((msg) => (
                    <div key={msg.id} className="mb-2">
                        <strong>{msg.user.name}: </strong>
                        <span>{msg.message}</span>
                    </div>
                ))}
            </div>
            <form onSubmit={sendMessage} className="mt-4 flex">
                <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="flex-1 border p-2 rounded"
                    placeholder="Type a message..."
                />
                <button className="ml-2 px-4 py-2 bg-blue-600 text-white rounded">
                    Send
                </button>
            </form>
        </div>
    );
}
