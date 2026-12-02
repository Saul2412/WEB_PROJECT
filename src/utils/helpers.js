/**
 * Funciones auxiliares generales
 */

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
  }).format(amount);
};

export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString("es-MX");
};

export const capitalize = (text) => {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};

export const getInitials = (fullName) => {
  if (!fullName) return "";
  return fullName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
};

export const isAdmin = (role) => role?.toUpperCase() === "ADMIN";
export const isUser = (role) => role?.toUpperCase() === "USER";
