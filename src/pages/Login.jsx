import { useState } from "react";
import { useAuth } from "../auth";

export default function Login() {
  const { login, signup } = useAuth();
  const [mode, setMode] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const isSignup = mode === "signup";

  const submit = async (e) => {
    e.preventDefault();
    if (username.trim().length < 3) return setError("Username must be at least 3 characters.");
    if (password.length < 6) return setError("Password must be at least 6 characters.");
    if (isSignup && password !== confirm) return setError("Passwords do not match.");
    const message = isSignup ? await signup(username, password) : await login(username, password);
    setError(message);
  };

  const switchMode = () => {
    setMode(isSignup ? "login" : "signup");
    setError("");
  };

  return (
    <main className="auth">
      <h1>Expense Tracker</h1>
      <section className="panel" aria-labelledby="auth-title">
        <h2 id="auth-title">{isSignup ? "Create account" : "Log in"}</h2>
        <form onSubmit={submit} noValidate>
          <label htmlFor="l-user">Username</label>
          <input id="l-user" autoComplete="username" value={username} onChange={(e) => setUsername(e.target.value)} />

          <label htmlFor="l-pass">Password</label>
          <input
            id="l-pass"
            type="password"
            autoComplete={isSignup ? "new-password" : "current-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {isSignup && (
            <>
              <label htmlFor="l-confirm">Confirm password</label>
              <input id="l-confirm" type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
            </>
          )}

          {error && <p className="error" role="alert">{error}</p>}

          <div className="actions">
            <button type="submit">{isSignup ? "Create account" : "Log in"}</button>
          </div>
        </form>
        <p className="muted">
          {isSignup ? "Already have an account? " : "New here? "}
          <button type="button" className="link plain" onClick={switchMode}>
            {isSignup ? "Log in" : "Create an account"}
          </button>
        </p>
      </section>
    </main>
  );
}
