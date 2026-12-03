import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { api } from "../api";
import useAuth from "../auth/useAuth";
import "./Auth.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const notice = location.state?.notice;
  const redirectTo = location.state?.from || "/dashboard";

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const data = await api("/login", { method: "POST", body: { username, password } });
      login(data);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <div className="authPage">
      <div className="panel authCard">
        <h2>Member login</h2>
        {notice && <p className="alert alert-ok" role="status">{notice}</p>}
        <form onSubmit={handleLogin} className="stack">
          <div className="field">
            <label htmlFor="username">Username</label>
            <input id="username" type="text" autoComplete="username"
              value={username} onChange={(e) => setUsername(e.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" autoComplete="current-password"
              value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? "Logging in..." : "Log in"}
          </button>
        </form>
        {error && <p className="alert alert-error" role="alert">{error}</p>}
        <p className="authSwitch">New here? <Link to="/signup">Join the gym</Link></p>
      </div>
    </div>
  );
}
