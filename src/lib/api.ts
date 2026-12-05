import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000",
  headers: { "Content-Type": "application/json" },
});

/** FastAPI validation errors arrive as `{detail: string | {msg, loc, ...}}`. */
export function errorMessage(err: unknown, fallback: string): string {
  if (!axios.isAxiosError(err)) return fallback;
  const detail = err.response?.data?.detail;
  if (typeof detail === "string" && detail.trim()) return detail;
  if (Array.isArray(detail) && detail[0]?.msg) return String(detail[0].msg);
  if (err.response?.status === 401) return "Incorrect email or password.";
  if (err.response?.status === 404) return "No account found for that email.";
  if (!err.response) return "Unable to reach the server. Please try again.";
  return fallback;
}
