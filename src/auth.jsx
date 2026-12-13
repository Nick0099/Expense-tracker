import { createContext, useContext, useState } from "react";

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

const USERS = "expense-tracker-users";
const SESSION = "expense-tracker-session";

const read = (key, fallback) => {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
};
const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
};

// Hash the password so it is not stored as plain text
async function hash(text) {
  if (!window.crypto?.subtle) return text;
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

// signup and login return an error message, or "" when they succeed
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read(SESSION, null));

  const signup = async (username, password) => {
    const name = username.trim();
    const users = read(USERS, []);
    if (users.some((u) => u.username.toLowerCase() === name.toLowerCase())) return "That username is already taken.";
    write(USERS, [...users, { username: name, hash: await hash(password) }]);
    write(SESSION, name);
    setUser(name);
    return "";
  };

  const login = async (username, password) => {
    const name = username.trim().toLowerCase();
    const found = read(USERS, []).find((u) => u.username.toLowerCase() === name);
    if (!found || found.hash !== (await hash(password))) return "Wrong username or password.";
    write(SESSION, found.username);
    setUser(found.username);
    return "";
  };

  const logout = () => {
    try {
      localStorage.removeItem(SESSION);
    } catch {
      /* ignore */
    }
    setUser(null);
  };

  return <Ctx.Provider value={{ user, signup, login, logout }}>{children}</Ctx.Provider>;
}
