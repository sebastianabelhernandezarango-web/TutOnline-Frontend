import React, { useEffect, useState } from "react";
import "../Styles/PerfilTutor.css";
 
interface Tutor {
  id: string;
  name: string;
  email: string;
  especialidades: string[];
  description: string;
  price_per_hour: number;
  rating: number;
  reviews_count: number;
  experience_years: number;
  location: string;
  disponibilidad: string[];
  verified: boolean;
}
 
const BusquedaTutores: React.FC = () => {
  const [tutores, setTutores] = useState<Tutor[]>([]);
  const [busqueda, setBusqueda] = useState("");
 
  const fetchTutors = async () => {
    try {
      const res = await fetch(
        "https://tutonline-app.up.railway.app/tutonline/tutors"
      );
      const data = await res.json();
      setTutores(data);
    } catch (error) {
      console.error("Error cargando tutores:", error);
    }
  };
 
  useEffect(() => {
    fetchTutors();
  }, []);
 
  const tutoresFiltrados = tutores.filter((tutor) => {
    const q = busqueda.toLowerCase();
    return (
      tutor.name.toLowerCase().includes(q) ||
      tutor.especialidades.some((e) => e.toLowerCase().includes(q))
    );
  });
 
  return (
    <div className="contenedor-tutores">
      <h1 className="titulo-busqueda">Encuentra a tu tutor ideal</h1>
 
      {/* Buscador */}
      <input
        type="text"
        placeholder="Buscar por nombre o materia..."
        className="barra-busqueda"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />
 
      {/* Lista */}
      <div className="lista-tutores">
        {tutoresFiltrados.map((tutor) => (
          <div key={tutor.id} className="tarjeta-tutor-nuevo">
            {/* Header con color principal */}
            <div
              className="tutor-header-bg"
              style={{ backgroundColor: "#1e3a8a" }}
            >
              <div className="info-principal">
                <div className="avatar-siglas">
                  {tutor.name
                    .split(" ")
                    .map((x) => x[0])
                    .join("")
                    .toUpperCase()
                    .slice(0, 2)}
                </div>
 
                <div>
                  <div className="nombre-verificado">
                    <h3>{tutor.name}</h3>
                    {tutor.verified && (
                      <span className="tag-verificado">✓ Verificado</span>
                    )}
                  </div>
 
                  <p className="materia">{tutor.especialidades.join(", ")}</p>
                  <p className="experiencia">
                    {tutor.experience_years} años de experiencia
                  </p>
                </div>
              </div>
 
              <div className="stats-precio">
                <p className="calificacion-header">
                  ⭐ {tutor.rating} ({tutor.reviews_count})
                </p>
                <p className="precio-header">${tutor.price_per_hour}/h</p>
              </div>
            </div>
 
            {/* Cuerpo */}
            <div className="tutor-body-content">
              <p className="descripcion-tarjeta">
                {tutor.description || "Este tutor no tiene descripción aún."}
              </p>
 
              {/* Chips */}
              <div className="chips-materias">
                {tutor.especialidades.map((esp, i) => (
                  <span key={i} className="chip">
                    {esp}
                  </span>
                ))}
              </div>
 
              {/* Iconos */}
              <div className="info-iconos">
                <div>📍 {tutor.location}</div>
                <div>⏳ {tutor.experience_years} años exp.</div>
                <div>⭐ {tutor.rating}</div>
              </div>
 
              {/* Botones */}
              <div className="botones-tarjeta">
                <button className="btn-chat">Chat</button>
                <button
                  className="btn-reservar-tarjeta"
                  style={{ backgroundColor: "#1e3a8a" }}
                >
                  Reservar
                </button>
                <button className="btn-favorito-tarjeta">🤍</button>
              </div>
            </div>
 
          </div>
        ))}
      </div>
    </div>
  );
};
 
export default BusquedaTutores;
 