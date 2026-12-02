import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { ROLES } from "../../utils/constants";

export default function ProtectedRoute({ children, allowedRoles = [] }) {
  const { user, role, loading } = useAuth();

  if (loading) {
    return null;
  }

  if (!user) {
    return <Navigate to="/Login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    // Cada rol vuelve a su pantalla principal para evitar bucles
    const destino = role === ROLES.ADMIN ? "/AdminPanel" : "/Inventario";
    return <Navigate to={destino} replace />;
  }

  return children;
}
