/**
 * Servicios por entidad
 * Aquí se agregan los servicios concretos (materiales, prestamos, usuarios, etc.)
 * usando apiClient como base. No se sobrescribe ningún servicio existente.
 */

import { apiClient } from "./apiClient";

// Arma ?deporte=...&disponible=true, ignorando vacíos y "Todos"
const buildQuery = (params = {}) => {
  const query = new URLSearchParams(
    Object.entries(params).filter(
      ([, v]) => v !== undefined && v !== null && v !== "" && v !== "Todos",
    ),
  ).toString();
  return query ? `?${query}` : "";
};

export const AuthService = {
  login: (data) =>
    apiClient("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  register: (data) =>
    apiClient("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  me: () => apiClient("/api/auth/me", { method: "GET" }),
};

export const MaterialService = {
  listar: (params) =>
    apiClient(`/api/sports/items${buildQuery(params)}`, { method: "GET" }),
  obtener: (id) => apiClient(`/api/sports/items/${id}`, { method: "GET" }),
  crear: (data) =>
    apiClient("/api/sports/items", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  actualizar: (id, data) =>
    apiClient(`/api/sports/items/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  eliminar: (id) => apiClient(`/api/sports/items/${id}`, { method: "DELETE" }),
};

export const PrestamoService = {
  listar: () => apiClient("/api/sports/loans", { method: "GET" }),
  solicitar: (data) =>
    apiClient("/api/sports/loans", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  devolver: (id, data) =>
    apiClient(`/api/sports/loans/${id}/return`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
};

export const UsuarioService = {
  perfil: () => apiClient("/api/auth/me", { method: "GET" }),
  actualizar: (data) =>
    apiClient("/usuarios/perfil", {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  listar: () => apiClient("/api/users", { method: "GET" }),
  cambiarRol: (id, rol) =>
    apiClient(`/api/users/${id}/role`, {
      method: "PATCH",
      body: JSON.stringify({ rol }),
    }),
  cambiarEstado: (id, activo) =>
    apiClient(`/api/users/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ activo }),
    }),
};
