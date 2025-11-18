import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import '../Styles/ReservaClase.css';
 
type BackendTutor = {
  id?: string;
  name?: string;
  email?: string;
  especialidades?: string[];
  description?: string;
  price_per_hour?: number | string;
  rating?: number | string;
  reviews_count?: number | string;
  experience_years?: number;
  location?: string;
  disponibilidad?: string[];
  verified?: boolean;
 
  // posibles campos alternativos:
  nombre?: string;
  especialidad?: string;
  calificacion?: number | string;
  resenasCount?: number | string;
  imagen?: string;
  precioHora?: number | string;
};
 
interface LocationState {
  tutorAReservar?: BackendTutor;
}

 
const Reserva: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
 
  const incoming = (location.state as LocationState)?.tutorAReservar;

    // Estados
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [duracionSeleccionada, setDuracionSeleccionada] = useState<number>(60);
  const [notasClase, setNotasClase] = useState<string>('');
  const [modalidadClase, setModalidadClase] = useState<string>('Online');
  
 
  useEffect(() => {
    if (!incoming) {
      const t = setTimeout(() => navigate('/busqueda'), 200);
      return () => clearTimeout(t);
    }
  }, [incoming, navigate]);
 
  if (!incoming) {
    return <div className="reserva-container">Redirigiendo a búsqueda...</div>;
  }
 
  // Normalización de datos
  const tutor = {
    name: incoming.name ?? incoming.nombre ?? 'Profesor',
 
    specialty:
      incoming.especialidad
        ? String(incoming.especialidad)
        : incoming.especialidades?.[0] ?? 'General',
 
    rating: Number(incoming.rating ?? incoming.calificacion ?? 0),
    reviews_count: Number(incoming.reviews_count ?? incoming.resenasCount ?? 0),
 
    image_url: incoming.imagen ?? '',
 
    price_per_hour: Number(incoming.price_per_hour ?? incoming.precioHora ?? 0),
  };
 
  // Precios
  const precioBasePorMinuto = tutor.price_per_hour / 60 || 0;
  const precioClase = precioBasePorMinuto * duracionSeleccionada;
  const tarifaPlataforma = 2.5;
  const totalPagar = precioClase + tarifaPlataforma;
 
  const fechaSeleccionadaTexto = selectedDate
    ? selectedDate.toLocaleDateString('es-ES', {
        weekday: 'long',
        day: 'numeric',
        month: 'long'
      })
    : '';
 
  // Confirmar reserva
  const handleConfirm = async () => {
    const payload = {
      tutorName: tutor.name,
      tutorSpecialty: tutor.specialty,
      price_per_hour: tutor.price_per_hour,
      date: selectedDate.toISOString(),
      duration_min: duracionSeleccionada,
      modalidad: modalidadClase,
      notas: notasClase,
    };
 
    console.log('Payload reserva:', payload);
 
    alert(
      `Reserva creada (simulada) con ${tutor.name} el ${fechaSeleccionadaTexto} — total $${totalPagar.toFixed(2)}`
    );
  };
 
  return (
    <div className="reserva-container">
      <header className="reserva-header">
        <button className="back-button" onClick={() => navigate(-1)}>
          {'<'} Volver
        </button>
        <h2 className="header-title">Reservar Clase</h2>
      </header>
 
      <div className="reserva-main-content">
        {/* Columna izquierda */}
        <div className="reserva-details-column">
          {/* Tutor info */}
          <section className="tutor-info">
            <div className="tutor-profile">
              {tutor.image_url ? (
                <img src={tutor.image_url} alt={tutor.name} className="tutor-image" />
              ) : (
                <div
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: '#ddd',
                    fontWeight: 700,
                    fontSize: 18,
                    color: '#333'
                  }}
                >
                  {tutor.name
                    .split(' ')
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join('')
                    .toUpperCase()}
                </div>
              )}
 
              <div style={{ marginLeft: 12 }}>
                <h3 className="tutor-name">{tutor.name}</h3>
                <p className="tutor-profession">Profesor de {tutor.specialty}</p>
                <p className="tutor-rating">
                  ⭐ {Number(tutor.rating).toFixed(1)} ({tutor.reviews_count})
                </p>
              </div>
            </div>
 
            <p className="tutor-price">
              ${Number(tutor.price_per_hour).toFixed(2)} por hora
            </p>
          </section>
 
          {/* Calendario */}
          <section className="date-time-selector">
            <h4>Seleccionar Fecha</h4>
            <div className="calendar-wrapper">
              <Calendar
                onChange={(value) => setSelectedDate(value as Date)}
                value={selectedDate}
                minDate={new Date()}
                locale="es-ES"
              />
            </div>
          </section>
 
          {/* Detalles de clase */}
          <section className="class-details">
            <h4>Detalles de la Clase</h4>
 
            <div className="detail-item">
              <label htmlFor="duration-select">Duración</label>
              <select
                id="duration-select"
                value={duracionSeleccionada}
                onChange={(e) => setDuracionSeleccionada(Number(e.target.value))}
              >
                <option value={30}>
                  30 min - ${(precioBasePorMinuto * 30).toFixed(2)}
                </option>
                <option value={60}>
                  60 min - ${(precioBasePorMinuto * 60).toFixed(2)}
                </option>
                <option value={90}>
                  90 min - ${(precioBasePorMinuto * 90).toFixed(2)}
                </option>
                <option value={120}>
                  120 min - ${(precioBasePorMinuto * 120).toFixed(2)}
                </option>
              </select>
            </div>
 
            <div className="detail-item">
              <label>Modalidad</label>
              <div className="radio-group">
                <label className="radio-option">
                  <input
                    type="radio"
                    name="modalidad"
                    value="Online"
                    checked={modalidadClase === 'Online'}
                    onChange={() => setModalidadClase('Online')}
                  />
                  Online
                </label>
                <label className="radio-option">
                  <input
                    type="radio"
                    name="modalidad"
                    value="Presencial"
                    checked={modalidadClase === 'Presencial'}
                    onChange={() => setModalidadClase('Presencial')}
                  />
                  Presencial
                </label>
              </div>
            </div>
 
            <div className="detail-item">
              <label htmlFor="notes-textarea">Notas (opcional)</label>
              <textarea
                id="notes-textarea"
                value={notasClase}
                onChange={(e) => setNotasClase(e.target.value)}
                placeholder="Qué te gustaría trabajar en la clase..."
              />
            </div>
          </section>
        </div>
 
        {/* Columna derecha */}
        <div className="reserva-summary-column">
          <div className="summary-box">
            <h4>Resumen de Reserva</h4>
 
            <div className="summary-line">
              <span>Fecha:</span>
              <span>{fechaSeleccionadaTexto}</span>
            </div>
 
            <div className="summary-line">
              <span>Duración:</span>
              <span>{duracionSeleccionada} min</span>
            </div>
 
            <div className="summary-line">
              <span>Clase:</span>
              <span>${precioClase.toFixed(2)}</span>
            </div>
 
            <div className="summary-line">
              <span>Tarifa plataforma:</span>
              <span>${tarifaPlataforma.toFixed(2)}</span>
            </div>
 
            <div className="summary-total">
              <span>Total:</span>
              <span>${totalPagar.toFixed(2)}</span>
            </div>
 
            <button className="confirm-button" onClick={handleConfirm}>
              Confirmar Reserva
            </button>
            <p className="terms-note">
              Al confirmar aceptas los términos y condiciones.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
 
export default Reserva;