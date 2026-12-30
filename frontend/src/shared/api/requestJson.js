const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || "/api").replace(/\/$/, "");

export async function requestJson(path, method = "GET", payload) {
  const response = await fetch(apiBaseUrl + path, {
    method,
    headers: payload && { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const problem = await response.json().catch(() => null);
    throw new Error(problem?.error || "Unable to complete the request. Please try again.");
  }
  return response.json();
}
