import { useState } from "react";
import { SYSTEM_PROMPT } from "../components/aiConfig";
 
const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;
const MODEL = "gemini-2.0-flash";
 
export function useGemini() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "¡Hola! Soy Tuto 👋 ¿En qué te puedo ayudar hoy?" }
  ]);
 
  async function sendMessage(text: string) {
    const userMsg = { sender: "user", text };
    setMessages(prev => [...prev, userMsg]);
 
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            system_instruction: {
              role: "system",
              parts: [{ text: SYSTEM_PROMPT }]
            },
            contents: [
              { role: "user", parts: [{ text }] }
            ]
          })
        }
      );
 
      const data = await response.json();
      const botText =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "Lo siento, no pude generar respuesta.";
 
      const botMsg = { sender: "bot", text: botText };
      setMessages(prev => [...prev, botMsg]);
 
    } catch (_err) {
      setMessages(prev => [
        ...prev,
        { sender: "bot", text: "Error conectando con Google AI." }
      ]);
    }
  }
 
  return { messages, sendMessage };
}
 