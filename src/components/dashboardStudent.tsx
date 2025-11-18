import "../Styles/Dashboard.css";
import type { User } from "../types/user";
import { useState } from "react";
import { BuscarPanel } from "../components/Dashboard/buscarPanel";
import { MensajesPanel } from "../components/Dashboard/mensajePanel";
import { CalendarioPanel } from "../components/Dashboard/calendarioPanel";


/* ------------------- TIPOS ------------------- */
export interface Reserva {
  id: string;
  tutor_name: string;
  modalidad: string;
  fecha_inicio: string;
  precio: number;
  estado: string;
}

export interface Pago {
  id: string;
  monto: number;
  fecha: string;
}

export interface HistorialItem {
  id: string;
  total: number;
  fecha: string;
}

export interface DashboardStudentData {
  reservas: Reserva[];
  pagos: Pago[];
  historial: HistorialItem[];
}

interface Props {
  user: User;
  dashboardData: DashboardStudentData;
}

/* ------------------ COMPONENTE PRINCIPAL ------------------ */
export default function DashboardStudent({ user, dashboardData }: Props) {
  const { reservas, historial } = dashboardData;

  const [modalReserva, setModalReserva] = useState<Reserva | null>(null);
  const [activePanel, setActivePanel] = useState<"buscar" | "mensajes" | "calendario" | "configuracion" | null>(null);

  const progreso = historial.reduce((acc, item) => acc + item.total, 0);

  const openModal = (reserva: Reserva) => setModalReserva(reserva);
  const closeModal = () => setModalReserva(null);

  // Aseguramos que user.id no sea null ni undefined
  const studentId = user.id ?? "";

  return (
    <div className="dashboard-student container-fluid">
      <div className="row">
        {/* ---------------- SIDEBAR IZQUIERDO ---------------- */}
        <aside className="col-lg-3 col-md-4 sidebar">
          <div className="profile-card">
            <img src="/img/student-profile.jpg" alt="Foto" className="profile-img" />
            <h3>{user.name}</h3>
            <p className="text-muted">Estudiante</p>
            <span className="plan-badge">Plan Básico</span>
          </div>

          {/* -------- MENÚ LATERAL FUNCIONAL -------- */}
          <nav className="menu mt-4">
            <ul>
              <li className="active">Inicio</li>
              <li onClick={() => setActivePanel("buscar")}>Buscar</li>
              <li onClick={() => setActivePanel("mensajes")}>Mensajes <span className="badge">3</span></li>
              <li onClick={() => setActivePanel("calendario")}>Calendario <span className="badge">2</span></li>
              <li onClick={() => setActivePanel("configuracion")}>Configuración</li>
            </ul>
          </nav>

          <div className="progress-card mt-4">
            <h6>Progreso del mes</h6>
            <div className="progress">
              <div
                className="progress-bar"
                style={{ width: `${Math.min(100, progreso * 10)}%` }}
              ></div>
            </div>
            <small>{reservas.length} / 10 clases completadas</small>
          </div>
        </aside>

        {/* ---------------- FEED CENTRAL ---------------- */}
        <main className="col-lg-6 col-md-8 feed">
          <div className="post-box mb-4">
            <div className="post-input">
              <img src="/img/student-profile.jpg" alt="Usuario" className="user-avatar" />
              <input type="text" placeholder="¿Qué estás aprendiendo hoy?" className="form-control" />
            </div>
          </div>

          {reservas.map((r) => (
            <div key={r.id} className="post-card">
              <div className="post-header">
                <div className="user-avatar">MG</div>
                <div>
                  <h5>{r.tutor_name} <span className="badge-area">{r.modalidad}</span></h5>
                  <small>{new Date(r.fecha_inicio).toLocaleString()} · ${r.precio}</small>
                </div>
                <button className="btn-follow" onClick={() => openModal(r)}>Ver</button>
              </div>
              <p>Estado: {r.estado}</p>
              <div className="post-actions">
                <span>💬</span>
                <span>🔗 Compartir</span>
                <button className="btn-solicitar" onClick={() => alert(`Solicitando clase con ${r.tutor_name}`)}>Solicitar clase</button>
              </div>
            </div>
          ))}
        </main>

        {/* ---------------- SIDEBAR DERECHO ---------------- */}
        <aside className="col-lg-3 col-md-12 rightbar">
          <div className="card sugeridos">
            <h5>🎓 Tutores sugeridos</h5>
            <ul></ul>
          </div>

          <div className="card actividad mt-4">
            <h5>📘 Actividad reciente</h5>
            <ul>
              <li>✅ Clase completada</li>
              <li>🟢 Nueva conexión</li>
              <li>🏆 Logro desbloqueado</li>
            </ul>
          </div>
        </aside>
      </div>

      {/* ---------------- MODAL UNIVERSAL DEL MENÚ ---------------- */}
      {activePanel && (
        <div className="modal big-modal">
          <button className="close-btn" onClick={() => setActivePanel(null)}>✖</button>

          {activePanel === "buscar" && <BuscarPanel />}
          {activePanel === "mensajes" && <MensajesPanel studentId={studentId} />}
          {activePanel === "calendario" && <CalendarioPanel studentId={studentId} />}
        </div>
      )}

      {/* -------------- MODAL DE RESERVA INDIVIDUAL -------------- */}
      {modalReserva && (
        <div className="modal">
          <h2>Detalles de la clase</h2>
          <p>Tutor: {modalReserva.tutor_name}</p>
          <p>Modalidad: {modalReserva.modalidad}</p>
          <p>Precio: ${modalReserva.precio}</p>
          <p>Fecha: {new Date(modalReserva.fecha_inicio).toLocaleString()}</p>
          <p>Estado: {modalReserva.estado}</p>
          <button onClick={closeModal}>Cerrar</button>
        </div>
      )}
    </div>
  );
}
