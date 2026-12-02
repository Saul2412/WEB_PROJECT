/**
 * Cliente HTTP genérico con doble header JWT
 * - x-api-token: token de aplicación desde variables de entorno
 * - Authorization: Bearer <token> del usuario autenticado
 * Manejo automático de errores 401, 403, 404 y 500
 *
 * Devuelve el objeto Response de fetch para que cada página pueda
 * leer el JSON y decidir qué mensaje mostrar.
 */

import { API_CONFIG, STORAGE_KEYS } from "../utils/constants";

const getToken = () => {
  if (typeof window === "undefined") return null;
  return (
    localStorage.getItem(STORAGE_KEYS.TOKEN) ||
    sessionStorage.getItem(STORAGE_KEYS.TOKEN)
  );
};

const setToken = (token, remember = false) => {
  if (typeof window === "undefined") return;
  if (remember) {
    localStorage.setItem(STORAGE_KEYS.TOKEN, token);
  } else {
    sessionStorage.setItem(STORAGE_KEYS.TOKEN, token);
  }
};

const removeToken = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEYS.TOKEN);
  sessionStorage.removeItem(STORAGE_KEYS.TOKEN);
  localStorage.removeItem(STORAGE_KEYS.USER);
  localStorage.removeItem(STORAGE_KEYS.ROLE);
};

// En login/registro un 401 son credenciales inválidas, no una sesión expirada.
const isAuthEndpoint = (endpoint) =>
  endpoint.startsWith("/api/auth/login") ||
  endpoint.startsWith("/api/auth/register");

export const apiClient = async (endpoint, options = {}) => {
  const token = getToken();

  const headers = {
    "Content-Type": "application/json",
    "x-api-token": API_CONFIG.APP_TOKEN,
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_CONFIG.BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  // Sesión expirada: se limpia y se regresa al login
  if (response.status === 401) {
    if (isAuthEndpoint(endpoint)) {
      // Se devuelve la respuesta para mostrar el mensaje real de la API
      return response;
    }

    removeToken();
    if (
      typeof window !== "undefined" &&
      window.location.pathname !== "/Login"
    ) {
      window.location.href = "/Login";
    }
    throw new Error("Sesión expirada. Inicia sesión de nuevo (401)");
  }

  // Sin permisos para este recurso
  if (response.status === 403) {
    throw new Error(
      "Acceso denegado. No tienes permisos para este recurso (403)",
    );
  }

  // Recurso no existe
  if (response.status === 404) {
    throw new Error("Recurso no encontrado en el servidor (404)");
  }

  // Error interno del servidor
  if (response.status === 500) {
    throw new Error("Error interno del servidor (500). Intenta más tarde.");
  }

  return response;
};

export const setAuthToken = setToken;
export const clearAuthToken = removeToken;
