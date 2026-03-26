const AUTH_KEY = "campus_event_hub_auth_v2";

export function setSession(user) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(user)); // {id, username, role}
}
export function getSession() {
  const raw = localStorage.getItem(AUTH_KEY);
  return raw ? JSON.parse(raw) : null;
}
export function logout() {
  localStorage.removeItem(AUTH_KEY);
}
