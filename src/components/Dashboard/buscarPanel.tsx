import { useEffect, useState } from "react";

interface Tutor {
  id: string;
  name: string;
  precio_hora: number;
  especialidades: string[];
  rating: number;
}

export const BuscarPanel = () => {
  const [tutores, setTutores] = useState<Tutor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTutores = async () => {
      try {
        const res = await fetch("/tutonline/tutors-extras/suggested");
        const data = await res.json();
        setTutores(data);
      } catch (err) {
        console.error("Error cargando tutores:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTutores();
  }, []);

  if (loading) return <p>Cargando tutores...</p>;
  if (tutores.length === 0) return <p>No se encontraron tutores.</p>;

  return (
    <div>
      <h2>Tutores sugeridos</h2>
      <ul>
        {tutores.map((t) => (
          <li key={t.id}>
            {t.name} – ${t.precio_hora} – Rating: {t.rating}
          </li>
        ))}
      </ul>
    </div>
  );
};
