import { useEffect, useState } from "react";

interface Reserva {
  id: string;
  tutor_name: string;
  fecha_inicio: string;
  duracion_min: number;
  modalidad: string;
  estado: string;
}

interface CalendarioPanelProps {
  studentId: string;
}

export const CalendarioPanel = ({ studentId }: CalendarioPanelProps) => {
  const [reservas, setReservas] = useState<Reserva[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReservas = async () => {
      try {
        const res = await fetch(`/tutonline/dashboard/student/${studentId}`);
        const data = await res.json();
        setReservas(data.reservas || []);
      } catch (err) {
        console.error("Error cargando reservas:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchReservas();
  }, [studentId]);

  if (loading) return <p>Cargando reservas...</p>;
  if (reservas.length === 0) return <p>No tienes reservas.</p>;

  return (
    <div>
      <h2>Mis Reservas</h2>
      <ul>
        {reservas.map((r) => (
          <li key={r.id}>
            <strong>{r.tutor_name}</strong> – {new Date(r.fecha_inicio).toLocaleString()} – {r.modalidad} – Estado: {r.estado}
          </li>
        ))}
      </ul>
    </div>
  );
};
