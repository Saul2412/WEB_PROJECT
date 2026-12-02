import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthService } from "../services";
import "../components/styles/login.css";

const Icon = ({ children, size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

export default function Registro() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nombre: "",
    matricula: "",
    correo: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !formData.nombre.trim() ||
      !formData.matricula.trim() ||
      !formData.correo.trim() ||
      !formData.password
    ) {
      setError("Por favor complete los campos obligatorios");
      return;
    }

    if (formData.password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    const payload = {
      nombre: formData.nombre.trim(),
      matricula: formData.matricula.trim(),
      email: formData.correo.trim(),
      password: formData.password,
    };

    setLoading(true);
    try {
      const response = await AuthService.register(payload);
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (response.status === 409) {
          if (data?.campo === "matricula") {
            setError(
              "Ya existe una cuenta con esa matrícula. Inicia sesión o usa otra matrícula.",
            );
          } else if (data?.campo === "email") {
            setError(
              "Ya existe una cuenta con ese correo. Inicia sesión o usa otro correo.",
            );
          } else {
            setError(
              data?.message ||
                "Ya existe una cuenta con esos datos. Inicia sesión o usa otros datos.",
            );
          }
          return;
        }

        const detalle = data?.errors?.length
          ? data.errors.map((er) => `${er.campo}: ${er.mensaje}`).join("\n")
          : data?.message || "No se pudo crear la cuenta";
        setError(detalle);
        return;
      }

      navigate("/Login", { state: { cuentaCreada: true } });
    } catch (err) {
      setError(err.message || "No se pudo crear la cuenta");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <form onSubmit={handleSubmit} className="login-card">
        {/* Marca */}
        <div className="brand">
          <div className="brand-logo">
            <Icon size={28}>
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2v20" />
              <path d="M2 12h20" />
              <path d="M5 5c3 3 3 11 0 14" />
              <path d="M19 5c-3 3-3 11 0 14" />
            </Icon>
          </div>
          <div>
            <p className="brand-name">CampusPlay</p>
            <p className="brand-sub">Deporte universitario</p>
          </div>
        </div>

        {/* Encabezado */}
        <p className="eyebrow">ÚNETE A CAMPUSPLAY</p>
        <h1 className="title">Crea tu cuenta.</h1>
        <p className="subtitle">Usa tus datos institucionales para comenzar.</p>

        {/* Nombre completo */}
        <div className="group">
          <label htmlFor="nombre">Nombre completo</label>
          <div className="input-wrapper">
            <span className="input-icon">
              <Icon>
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </Icon>
            </span>
            <input
              id="nombre"
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              placeholder="Tu nombre y apellidos"
              required
            />
          </div>
        </div>

        {/* Matrícula */}
        <div className="group">
          <label htmlFor="matricula">Matrícula</label>
          <div className="input-wrapper">
            <span className="input-icon">
              <Icon>
                <path d="M4 9h16" />
                <path d="M4 15h16" />
                <path d="M10 3 8 21" />
                <path d="M16 3l-2 18" />
              </Icon>
            </span>
            <input
              id="matricula"
              type="text"
              name="matricula"
              value={formData.matricula}
              onChange={handleChange}
              placeholder="Tu matrícula"
              required
            />
          </div>
        </div>

        {/* Correo institucional */}
        <div className="group">
          <label htmlFor="correo">Correo institucional</label>
          <div className="input-wrapper">
            <span className="input-icon">
              <Icon>
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </Icon>
            </span>
            <input
              id="correo"
              type="email"
              name="correo"
              value={formData.correo}
              onChange={handleChange}
              placeholder="nombre@universidad.edu"
              required
            />
          </div>
        </div>

        {/* Contraseña */}
        <div className="group">
          <label htmlFor="password">Contraseña</label>
          <div className="input-wrapper">
            <span className="input-icon">
              <Icon>
                <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </Icon>
            </span>
            <input
              id="password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Mínimo 8 caracteres"
              required
            />
          </div>
        </div>

        {/* Confirmar contraseña */}
        <div className="group">
          <label htmlFor="confirmPassword">Confirmar contraseña</label>
          <div className="input-wrapper">
            <span className="input-icon">
              <Icon>
                <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </Icon>
            </span>
            <input
              id="confirmPassword"
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Repite tu contraseña"
              required
            />
          </div>
        </div>

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        {/* Botón */}
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? "Creando cuenta..." : "Crear cuenta"}
          <Icon size={18}>
            <path d="m9 18 6-6-6-6" />
          </Icon>
        </button>

        {/* Iniciar sesión */}
        <p className="signup-row">
          ¿Ya tienes una cuenta? <Link to="/Login">Acceder</Link>
        </p>

        {/* Pie */}
        <div className="login-footer">
          <Icon size={14}>
            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
            <path d="m9 12 2 2 4-4" />
          </Icon>
          <span>Acceso protegido por tu institución</span>
        </div>
      </form>
    </div>
  );
}
