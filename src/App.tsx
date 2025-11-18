import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/NavBar";
import LandingPage from "./Pages/LandingPage";
import BusquedaTutores from "./Pages/BusquedaTutores";
import MapasTutores from "./Pages/MapasTutores";
import Reserva from "./Pages/Reserva";
import PerfilTutor from "./Pages/PerfilTutor";
import Dashboard from "./Pages/dashboard";
import type { User } from "./context/ModalLogin"; // <--- usa el tipo original

function App() {
  // Aseguramos que user use el tipo exacto de ModalLogin
  const [user, setUser] = useState<User | null>(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  return (
    <Router>
      <Navbar
        user={user}
        setUser={setUser}   // ahora es compatible
        showLogin={showLogin}
        setShowLogin={setShowLogin}
        showRegister={showRegister}
        setShowRegister={setShowRegister}
      />

      <Routes>
        <Route
          path="/"
          element={<LandingPage user={user} setShowLogin={setShowLogin} />}
        />

        {user && (
          <>
            <Route path="/dashboard" element={<Dashboard user={user} />} />
            <Route path="/busqueda" element={<BusquedaTutores />} />
            <Route path="/mapas-tutores" element={<MapasTutores />} />
            <Route path="/reserva" element={<Reserva />} />
            <Route path="/perfil-tutor" element={<PerfilTutor />} />
          </>
        )}
      </Routes>
    </Router>
  );
}

export default App;

