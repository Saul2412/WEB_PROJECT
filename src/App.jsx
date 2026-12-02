import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login.jsx";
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
      <Route path="/Register" element={<Register />} />

      {/* Sprint 2: catálogo y préstamos del usuario */}
      <Route
        path="/MisPrestamos"
        element={
          <ProtectedRoute allowedRoles={[ROLES.USER]}>
            <MisPrestamos />
          </ProtectedRoute>
        }
      />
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
