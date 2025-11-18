import { useEffect, useState } from "react";

interface Mensaje {
  id: string;
  sender_id: string;
  message: string;
  created_at: string;
}

interface MensajesPanelProps {
  studentId: string;
}

export const MensajesPanel = ({ studentId }: MensajesPanelProps) => {
  const [mensajes, setMensajes] = useState<Mensaje[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMensajes = async () => {
      try {
        const res = await fetch(`/tutonline/chat/student/${studentId}`);
        const data = await res.json();
        setMensajes(data || []);
      } catch (err) {
        console.error("Error cargando mensajes:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMensajes();
  }, [studentId]);

  if (loading) return <p>Cargando mensajes...</p>;
  if (mensajes.length === 0) return <p>No tienes mensajes.</p>;

  return (
    <div>
      <h2>Mensajes</h2>
      <ul>
        {mensajes.map((m) => (
          <li key={m.id}>
            <strong>{m.sender_id}</strong>: {m.message} <br />
            <small>{new Date(m.created_at).toLocaleString()}</small>
          </li>
        ))}
      </ul>
    </div>
  );
};
