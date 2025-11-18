import { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaEye,
  FaEyeSlash,
  FaFacebook,
  FaGoogle
} from "react-icons/fa";
import { registerUser } from "../api/authService";

interface ModalRegisterProps {
  show: boolean;
  setShow: React.Dispatch<React.SetStateAction<boolean>>;
  switchToLogin?: () => void;
}

const ModalRegister: React.FC<ModalRegisterProps> = ({
  show,
  setShow,
  switchToLogin
}) => {
  const [userType, setUserType] = useState<"estudiante" | "tutor">("estudiante");
  const [showPassword, setShowPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  // Campos generales
  const [name, setName] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");

  // Campos tutor
  const [subjects, setSubjects] = useState("");
  const [bio, setBio] = useState("");
  const [precioHora, setPrecioHora] = useState<number | "">("");
  const [ubicacion, setUbicacion] = useState("");
  const [experiencia, setExperiencia] = useState<number | "">("");
  const [disponibilidad, setDisponibilidad] = useState("");

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (!acceptTerms) {
    alert("Debes aceptar los términos y condiciones");
    return;
  }

  try {
    await registerUser({
      name,
      lastname,
      email,
      password,
      role: userType === "tutor" ? "TUTOR" : "STUDENT",
      phone,
      especialidades: userType === "tutor" ? subjects.split(",").map(s => s.trim()) : undefined,
      bio: userType === "tutor" ? bio : undefined,
      precio_hora: userType === "tutor" ? (precioHora ? Number(precioHora) : undefined) : undefined,
      ubicacion: userType === "tutor" ? ubicacion : undefined,
      experiencia_anios: userType === "tutor" ? (experiencia ? Number(experiencia) : undefined) : undefined,
      disponibilidad: userType === "tutor" ? disponibilidad : undefined,
    });

    alert("Registro exitoso 🎉");
    setShow(false);
    switchToLogin?.();
  } catch (error: unknown) {
    if (error instanceof Error) alert(error.message);
  }
};


  return (
    <Modal show={show} onHide={() => setShow(false)} centered size="lg">
      <div className="p-4" style={{ backgroundColor: "#f8f9ff", borderRadius: "10px" }}>
        <Modal.Header closeButton className="border-0">
          <Modal.Title className="fw-bold text-center w-100">
            <span style={{ color: "#6f42c1" }}>TutoresOnLine</span>
            <p className="text-muted fs-6 mt-1">Accede a tu cuenta o crea una nueva</p>
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <div className="row">
            <div className="col-md-12">
              <div className="p-4 rounded-4 shadow-sm bg-white" style={{ borderTop: "6px solid #d63384" }}>
                <h5 className="fw-bold mb-4 d-flex align-items-center gap-2">
                  <FaChalkboardTeacher className="text-danger" /> Registrarse
                </h5>

                {/* Tipo de usuario */}
                <div className="d-flex gap-2 mb-3">
                  <Button
                    variant={userType === "estudiante" ? "primary" : "outline-primary"}
                    className="flex-fill"
                    onClick={() => setUserType("estudiante")}
                  >
                    <FaUserGraduate /> Estudiante
                  </Button>

                  <Button
                    variant={userType === "tutor" ? "success" : "outline-success"}
                    className="flex-fill"
                    onClick={() => setUserType("tutor")}
                  >
                    <FaChalkboardTeacher /> Tutor
                  </Button>
                </div>

                <Form onSubmit={handleRegister}>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <Form.Label>Nombre</Form.Label>
                      <Form.Control value={name} onChange={(e) => setName(e.target.value)} required />
                    </div>

                    <div className="col-md-6 mb-3">
                      <Form.Label>Apellido</Form.Label>
                      <Form.Control value={lastname} onChange={(e) => setLastname(e.target.value)} required />
                    </div>
                  </div>

                  <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Teléfono</Form.Label>
                    <Form.Control type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required />
                  </Form.Group>

                  <Form.Group className="mb-3 position-relative">
                    <Form.Label>Contraseña</Form.Label>
                    <div className="d-flex">
                      <Form.Control
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                      <Button variant="light" type="button" className="ms-2" onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                      </Button>
                    </div>
                  </Form.Group>

                  {/* Campos específicos para tutor */}
                  {userType === "tutor" && (
                    <>
                      <Form.Group className="mb-3">
                        <Form.Label>Materias que enseñas (separadas por coma)</Form.Label>
                        <Form.Control value={subjects} onChange={(e) => setSubjects(e.target.value)} placeholder="Ej: Matemáticas, Física..." required />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>Biografía</Form.Label>
                        <Form.Control as="textarea" rows={3} value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Cuéntanos sobre ti..." required />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>Precio por hora (USD)</Form.Label>
                        <Form.Control type="number" value={precioHora} onChange={(e) => setPrecioHora(Number(e.target.value))} required />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>Ubicación</Form.Label>
                        <Form.Control value={ubicacion} onChange={(e) => setUbicacion(e.target.value)} required />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>Años de experiencia</Form.Label>
                        <Form.Control type="number" value={experiencia} onChange={(e) => setExperiencia(Number(e.target.value))} required />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>Disponibilidad</Form.Label>
                        <Form.Control value={disponibilidad} onChange={(e) => setDisponibilidad(e.target.value)} placeholder="Ej: Lunes a Viernes 9am-5pm" required />
                      </Form.Group>
                    </>
                  )}

                  <Form.Check
                    type="checkbox"
                    className="mb-3"
                    checked={acceptTerms}
                    onChange={(e) => setAcceptTerms(e.target.checked)}
                    label={<span>Acepto los <a href="#">términos y condiciones</a></span>}
                  />

                  <Button type="submit" className={`w-100 py-2 fw-semibold text-white ${userType === "tutor" ? "bg-success" : "bg-primary"}`}>
                    Registrarse como {userType === "tutor" ? "Tutor" : "Estudiante"}
                  </Button>
                </Form>

                <p className="text-center mt-3">
                  ¿Ya tienes cuenta?
                  <a
                    href="#"
                    onClick={(e) => { e.preventDefault(); setShow(false); switchToLogin?.(); }}
                    className="text-danger fw-semibold ms-2"
                  >
                    Inicia sesión
                  </a>
                </p>

                <div className="text-center mt-4">
                  <p className="text-muted">O continúa con</p>
                  <div className="d-flex gap-3 justify-content-center">
                    <Button variant="light" className="border px-4"><FaGoogle className="text-danger" /> Google</Button>
                    <Button variant="light" className="border px-4"><FaFacebook className="text-primary" /> Facebook</Button>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </Modal.Body>
      </div>
    </Modal>
  );
};

export default ModalRegister;
