import { useEffect, useState } from "react";
import socket from "../service/socket";

interface Message {
  id: string;
  sender_id: string;
  message: string;
}

function ChatRoom({ reservationId, userId }: { reservationId: string; userId: string }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");

  useEffect(() => {
    socket.connect();
    socket.emit("joinRoom", reservationId);

    socket.on("receiveMessage", (msg: Message) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.off("receiveMessage");
      socket.disconnect();
    };
  }, [reservationId]);

  const send = () => {
    if (!text.trim()) return;

    socket.emit("sendMessage", {
      reservationId,
      senderId: userId,
      message: text.trim(),
    });

    setText("");
  };

  return (
    <div>
      <div style={{ height: "300px", overflow: "auto" }}>
        {messages.map((m) => (
          <div key={m.id}>
            <strong>{m.sender_id}</strong>: {m.message}
          </div>
        ))}
      </div>

      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={send}>Enviar</button>
    </div>
  );
}

export default ChatRoom;
