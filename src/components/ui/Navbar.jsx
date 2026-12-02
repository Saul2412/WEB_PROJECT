import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/Inventario">CampusPlay</Link>
      </div>
      <div className="navbar-menu">
        <Link to="/Inventario">Inventario</Link>
        <Link to="/MisPrestamos">Mis préstamos</Link>
      </div>
    </nav>
  );
}
