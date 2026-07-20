// Demo auth API — replace mock logic with real fetch() calls when backend is ready

const DEMO_USER = {
  username: "admin",
  password: "password123",
};

export async function loginUser(username, password) {
  await new Promise((resolve) => setTimeout(resolve, 700));

  if (username === DEMO_USER.username && password === DEMO_USER.password) {
    const fakeToken = btoa(`${username}:${Date.now()}`);
    return { success: true, token: fakeToken, user: { username } };
  }

  return { success: false, message: "Invalid username or password" };
}

export function saveSession(token, user) {
  sessionStorage.setItem("auth_token", token);
  sessionStorage.setItem("auth_user", JSON.stringify(user));
}

export function getSession() {
  const token = sessionStorage.getItem("auth_token");
  const user = sessionStorage.getItem("auth_user");
  return token && user ? { token, user: JSON.parse(user) } : null;
}

export function clearSession() {
  sessionStorage.removeItem("auth_token");
  sessionStorage.removeItem("auth_user");
}