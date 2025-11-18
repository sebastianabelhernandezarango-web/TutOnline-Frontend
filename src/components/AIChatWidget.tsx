import React, { useState } from "react";
import { useGemini } from "../components/useGemini";
import "../components/AIChatWidget.css";
 
const AIChatWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const { messages, sendMessage } = useGemini();
 
  const handleSend = () => {
    if (input.trim() === "") return;
    sendMessage(input);
    setInput("");
  };
 
  return (
    <div className="ai-chat-widget">
      {/* BOTÓN FLOTANTE */}
      <button className="chat-button" onClick={() => setOpen(!open)}>
        💬
      </button>
 
      {/* VENTANA DEL CHAT */}
      {open && (
        <div className="chat-window">
          <div className="chat-header">
            <strong>Tuto — Asistente IA</strong>
            <button onClick={() => setOpen(false)}>✖</button>
          </div>
 
          <div className="chat-body">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`msg ${msg.sender === "user" ? "user" : "bot"}`}
              >
                {msg.text}
              </div>
            ))}
          </div>
 
          <div className="chat-footer">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe algo..."
            />
            <button onClick={handleSend}>Enviar</button>
          </div>
        </div>
      )}
    </div>
  );
};
 
export default AIChatWidget;
 