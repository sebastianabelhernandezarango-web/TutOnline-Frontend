import type { User } from "../context/ModalLogin";
import "../Styles/Dashboard.css";
import { useState } from "react";

export interface ReservaTutor {
  id: string;
  student_name: string;
  fecha_inicio: string;
  precio: number;
  estado: string;
}

export interface PagoTutor {
  id: string;
  amount: number;
  fecha: string;
}

export interface DashboardTutorData {
  reservas: ReservaTutor[];
  pagos: PagoTutor[];
  historial: { id: string; total: number; fecha: string }[];
}

interface Props {
  user: User;
  dashboardData: DashboardTutorData;
}

export default function DashboardTutor({ user, dashboardData }: Props) {
  const reservas = dashboardData.reservas;
  const pagos = dashboardData.pagos;
  const [modalReserva, setModalReserva] = useState<ReservaTutor | null>(null);

  const totalEarnings = pagos.reduce((s: number, p: PagoTutor) => s + (p.amount || 0), 0);

  const openModal = (reserva: ReservaTutor) => setModalReserva(reserva);
  const closeModal = () => setModalReserva(null);

  return (
    <div className="dashboard-student container-fluid">
      <div className="row">
        <aside className="col-lg-3 col-md-4 sidebar">
          <div className="profile-card">
            <img src="/img/tutor-profile.jpg" alt="Foto" className="profile-img" />
            <h3>{user.name}</h3>
            <p className="text-muted">Tutor</p>
            <span className="plan-badge">Verificado</span>
          </div>

          <nav className="menu mt-4">
            <ul>
              <li className="active">Inicio</li>
              <li>Mis Clases</li>
              <li>Mensajes <span className="badge">5</span></li>
              <li>Calendario</li>
              <li>Configuración</li>
            </ul>
          </nav>

          <div className="progress-card mt-4">
            <h6>Ganancias</h6>
            <div className="progress">
              <div className="progress-bar" style={{ width: "60%" }}></div>
            </div>
            <small>Total: ${totalEarnings}</small>
          </div>
        </aside>

        <main className="col-lg-6 col-md-8 feed">
          <div className="post-card">
            <h5>Reservas recientes</h5>

            {reservas.map((r: ReservaTutor) => (
              <div key={r.id} style={{ padding: "0.75rem 0", borderBottom: "1px solid #eee" }}>
                <strong>{r.student_name}</strong> - {new Date(r.fecha_inicio).toLocaleString()}

                <div>Estado: {r.estado} · Precio: ${r.precio}</div>
                <div style={{ marginTop: 8 }}>
                  <button className="btn-solicitar" onClick={() => openModal(r)}>Ver detalles</button>
                </div>
              </div>
            ))}
          </div>

          <div className="post-card mt-3">
            <h5>Publicaciones</h5>
          </div>
        </main>

        <aside className="col-lg-3 col-md-12 rightbar">
          <div className="card actividad">
            <h5>📘 Actividad reciente</h5>
            <ul>
              <li>✅ Clase completada</li>
              <li>⏳ Reserva próxima</li>
            </ul>
          </div>
        </aside>
      </div>

      {/* MODAL DE RESERVA */}
      {modalReserva && (
        <div className="modal">
          <h2>Detalles de la clase</h2>
          <p>Estudiante: {modalReserva.student_name}</p>
          <p>Precio: ${modalReserva.precio}</p>
          <p>Fecha: {new Date(modalReserva.fecha_inicio).toLocaleString()}</p>
          <p>Estado: {modalReserva.estado}</p>
          <button onClick={closeModal}>Cerrar</button>
        </div>
      )}
    </div>
  );
}
