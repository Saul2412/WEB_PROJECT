/**
 * Constantes globales de la aplicación
 * Proyecto B - Material Deportivo (CampusPlay)
 */

export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL,
  APP_TOKEN: import.meta.env.VITE_API_APP_TOKEN,
  VERSION: import.meta.env.VITE_API_VERSION || "v1",
};

export const ROLES = {
  ADMIN: "ADMIN",
  USER: "USER",
};

export const ROUTES = {
  LOGIN: "/Login",
  REGISTER: "/Register",
  INVENTARIO: "/Inventario",
  MIS_PRESTAMOS: "/MisPrestamos",
  ADMIN_PANEL: "/AdminPanel",
  NOT_FOUND: "/*",
};

export const STORAGE_KEYS = {
  TOKEN: "token",
  USER: "user",
  ROLE: "role",
};

export const CATEGORIAS_MATERIAL = [
  "Todos",
  "Fútbol",
  "Básquetbol",
  "Voleibol",
  "Atletismo",
  "Béisbol",
  "Tenis de mesa",
];

export const ESTADOS_MATERIAL = ["NUEVO", "BUENO", "DESGASTADO"];
