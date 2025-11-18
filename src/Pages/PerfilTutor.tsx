import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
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
  const navigate = useNavigate();
 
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
 
  const handleReservarClick = (tutor: Tutor) => {
    navigate("/reserva", { state: { tutorAReservar: tutor } });
  };
 
  const tutoresFiltrados = tutores.filter((tutor) => {
    const q = busqueda.toLowerCase();
    return (
      tutor.name.toLowerCase().includes(q) ||
      tutor.especialidades.some((e) => e.toLowerCase().includes(q))
    );
  });
 
  const generarColor = (nombre: string) => {
    const hue = (nombre.charCodeAt(0) * 35) % 360;
    return `hsl(${hue}, 65%, 28%)`;
  };
 
  return (
    <div className="contenedor-tutores">
      <h1 className="titulo-busqueda">Encuentra a tu tutor ideal</h1>
 
      <input
        type="text"
        placeholder="Buscar por nombre o materia..."
        className="barra-busqueda"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />
 
      <div className="lista-tutores">
        {tutoresFiltrados.map((tutor) => {
          const colorHeader = generarColor(tutor.name);
 
          return (
            <div key={tutor.id} className="tarjeta-tutor-nuevo">
              <div
                className="tutor-header-bg"
                style={{ backgroundColor: colorHeader }}
              >
                <div className="info-principal">
                  <div
                    className="avatar-siglas"
                    style={{
                      backgroundColor: `hsl(${(tutor.name.charCodeAt(0) * 25) %
                        360}, 70%, 55%)`,
                      color: "white",
                    }}
                  >
                    {tutor.name
                      .split(" ")
                      .slice(0, 2)
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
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
 
              <div className="tutor-body-content">
                <p className="descripcion-tarjeta">
                  {tutor.description || "Este tutor no tiene descripción aún."}
                </p>
 
                <div className="chips-materias">
                  {tutor.especialidades.map((esp, i) => (
                    <span key={i} className="chip">{esp}</span>
                  ))}
                </div>
 
                <div className="info-iconos">
                  <div>📍 {tutor.location}</div>
                  <div>⏳ {tutor.experience_years} años exp.</div>
                  <div>⭐ {tutor.rating}</div>
                </div>
 
                <div className="botones-tarjeta">
                  <button className="btn-chat">Chat</button>
 
                  <button
                    className="btn-reservar-tarjeta"
                    style={{ backgroundColor: colorHeader }}
                    onClick={() => handleReservarClick(tutor)}
                  >
                    Reservar
                  </button>
 
                  <button className="btn-favorito-tarjeta">🤍</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
 
export default BusquedaTutores;