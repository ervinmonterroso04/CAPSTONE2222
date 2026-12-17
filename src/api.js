const API = import.meta.env.VITE_API ?? "http://localhost:3000";

/**
 * Calls the backend. Sends JSON, attaches the token when given, and throws an
 * Error with the server's message when the response isn't OK.
 */
export async function apiFetch(path, { token, method = "GET", body } = {}) {
  const headers = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(API + path, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (response.status === 204) return null;
  const isJson = response.headers.get("content-type")?.includes("application/json");
  const result = isJson ? await response.json() : await response.text();
  if (!response.ok) {
    const error = Error(typeof result === "string" ? result : "Request failed.");
    error.status = response.status;
    throw error;
  }
  return result;
}
