export const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3001/api";
export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || "http://localhost:3001";

export function getAuthHeaders() {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}
