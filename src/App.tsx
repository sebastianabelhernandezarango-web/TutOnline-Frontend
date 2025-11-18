import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/NavBar";
import LandingPage from "./Pages/LandingPage";
import BusquedaTutores from "./Pages/BusquedaTutores";
import MapasTutores from "./Pages/MapasTutores";
import Reserva from "./Pages/Reserva";
import PerfilTutor from "./Pages/PerfilTutor";
import Dashboard from "./Pages/dashboard";

import type { User } from "./types/user";
import ModalLogin from "./context/ModalLogin";
import ModalRegister from "./context/ModalRegister";

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  return (
    <Router>
      <Navbar
        user={user}
        setUser={setUser}
        showLogin={showLogin}
        setShowLogin={setShowLogin}
        showRegister={showRegister}
        setShowRegister={setShowRegister}
      />

      <Routes>
        <Route path="/" element={<LandingPage user={user} setShowLogin={setShowLogin} />} />

        {/* Rutas privadas */}
        <Route
          path="/dashboard"
          element={user ? <Dashboard user={user} /> : <Navigate to="/" />}
        />
        <Route
          path="/busqueda"
          element={user ? <BusquedaTutores /> : <Navigate to="/" />}
        />
        <Route
          path="/mapas-tutores"
          element={user ? <MapasTutores /> : <Navigate to="/" />}
        />
        <Route
          path="/reserva"
          element={user ? <Reserva /> : <Navigate to="/" />}
        />
        <Route
          path="/perfil-tutor"
          element={user ? <PerfilTutor /> : <Navigate to="/" />}
        />
      </Routes>

      {/* Modales */}
      <ModalLogin
        show={showLogin}
        setShow={setShowLogin}
        setShowRegister={setShowRegister}
        setUser={setUser}
      />
      <ModalRegister
        show={showRegister}
        setShow={setShowRegister}
        switchToLogin={() => setShowLogin(true)}
      />
    </Router>
  );
}

export default App;
