import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login.jsx";
import AdminPanel from "./pages/AdminPanel.jsx";
import MisPrestamos from "./pages/MisPrestamos.jsx";
import PaginaNotFound from "./pages/PaginaNotFound.jsx";
import Register from "./pages/Register.jsx";
import Inventario from "./pages/Inventario.jsx";
import ProtectedRoute from "./components/ui/ProtectedRoute.jsx";
import { ROLES } from "./utils/constants";

function App() {
  return (
    <Routes>
      {/* path: ruta de la página que se va a mostrar */}
      {/* element: componente que se va a mostrar en la ruta */}
      <Route path="/" element={<Login />} />
      <Route path="/Login" element={<Login />} />

      {/* Solo administradores: panel de altas, recepción y usuarios */}
      <Route
        path="/AdminPanel"
        element={
          <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
            <AdminPanel />
          </ProtectedRoute>
        }
      />

      {/* Solo usuarios: catálogo y préstamos */}
      <Route
        path="/MisPrestamos"
        element={
          <ProtectedRoute allowedRoles={[ROLES.USER]}>
            <MisPrestamos />
          </ProtectedRoute>
        }
      />
      <Route path="/Register" element={<Register />} />
      <Route
        path="/Inventario"
        element={
          <ProtectedRoute allowedRoles={[ROLES.USER]}>
            <Inventario />
          </ProtectedRoute>
        }
      />

      <Route path="/*" element={<PaginaNotFound />} />
    </Routes>
  );
}

export default App;
