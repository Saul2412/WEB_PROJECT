import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import PaginaNotFound from "./pages/PaginaNotFound.jsx";

function App() {
  return (
    <Routes>
      {/* Sprint 1: acceso al sistema */}
      <Route path="/" element={<Login />} />
      <Route path="/Login" element={<Login />} />
      <Route path="/Register" element={<Register />} />

      <Route path="/*" element={<PaginaNotFound />} />
    </Routes>
  );
}

export default App;
