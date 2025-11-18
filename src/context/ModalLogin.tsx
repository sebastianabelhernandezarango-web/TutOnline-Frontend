import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { FaGoogle, FaFacebook, FaEye, FaEyeSlash } from "react-icons/fa";
import type { LoginForm } from "../api/authService"; // type-only import
import { loginUser } from "../api/authService";

interface ModalLoginProps {
  show: boolean;
  setShow: React.Dispatch<React.SetStateAction<boolean>>;
  setShowRegister: React.Dispatch<React.SetStateAction<boolean>>;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
}

export interface User {
  name: string;
  email: string;
  role: "STUDENT" | "TUTOR";
  [key: string]: unknown; // campos opcionales adicionales
}

const ModalLogin: React.FC<ModalLoginProps> = ({
  show,
  setShow,
  setShowRegister,
  setUser,
}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData: LoginForm = { email, password };
      const response = await loginUser(formData);

      // Validamos que user exista y tenga las propiedades correctas
      if (
        response.user &&
        typeof response.user.name === "string" &&
        typeof response.user.email === "string" &&
        (response.user.role === "STUDENT" || response.user.role === "TUTOR")
      ) {
        // Creamos el objeto User sin duplicar campos
        const { name, email, role, ...rest } = response.user;
        setUser({ name, email, role, ...rest });
        setShow(false);
      } else {
        throw new Error("Datos de usuario inválidos");
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        alert(error.message);
      } else {
        alert("Credenciales incorrectas o error del servidor");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={() => setShow(false)} centered backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>Iniciar sesión</Modal.Title>
      </Modal.Header>

      <Modal.Body
        className="p-4 rounded-4 shadow-lg"
        style={{
          background: "linear-gradient(180deg, #ffffff 0%, #f8f9fa 100%)",
          border: "1px solid #dee2e6",
        }}
      >
        <div className="text-center mb-4">
          <h4 className="fw-bold text-primary mb-1">¡Bienvenido de nuevo!</h4>
          <p className="text-muted">Inicia sesión para continuar</p>
        </div>

        <Form onSubmit={handleLogin}>
          {/* Email */}
          <Form.Group className="mb-3">
            <Form.Label>Correo electrónico</Form.Label>
            <Form.Control
              type="email"
              placeholder="Ingresa tu correo"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Form.Group>

          {/* Password */}
          <Form.Group className="mb-3">
            <Form.Label>Contraseña</Form.Label>
            <div className="input-group">
              <Form.Control
                type={showPassword ? "text" : "password"}
                placeholder="Ingresa tu contraseña"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <Button
                variant="outline-secondary"
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </Button>
            </div>
          </Form.Group>

          {/* Remember */}
          <Form.Group className="d-flex align-items-center justify-content-between mb-3">
            <Form.Check
              type="checkbox"
              label="Recuérdame"
              checked={rememberMe}
              onChange={() => setRememberMe(!rememberMe)}
            />
            <a href="#" className="text-decoration-none small">
              ¿Olvidaste tu contraseña?
            </a>
          </Form.Group>

          {/* Botón principal */}
          <div className="d-grid gap-2 mb-4">
            <Button type="submit" disabled={loading}>
              {loading ? "Iniciando..." : "Iniciar sesión"}
            </Button>
          </div>

          {/* Social login */}
          <div className="text-center mb-3">
            <p className="text-muted">O continuar con</p>
            <div className="d-flex justify-content-center gap-3">
              <Button variant="outline-danger" className="d-flex align-items-center gap-2">
                <FaGoogle /> Google
              </Button>
              <Button variant="outline-primary" className="d-flex align-items-center gap-2">
                <FaFacebook /> Facebook
              </Button>
            </div>
          </div>

          {/* Registro */}
          <div className="text-center mt-3">
            <p>
              ¿No tienes cuenta?{" "}
              <a
                href="#"
                onClick={() => {
                  setShow(false);
                  setShowRegister(true);
                }}
              >
                Regístrate
              </a>
            </p>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default ModalLogin;
