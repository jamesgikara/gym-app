import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { api } from "../api";
import "./Auth.css";

export default function Signup() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  async function handleSignup(e) {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const data = await api("/signup", { method: "POST", body: { name, username, password } });
      navigate("/login", { replace: true, state: { notice: data.message + " Please log in." } });
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="authPage">
      <div className="panel authCard">
        <h2>Join the gym</h2>
        <form onSubmit={handleSignup} className="stack">
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input id="name" type="text" autoComplete="name" maxLength={60}
              value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="username">Username</label>
            <input id="username" type="text" autoComplete="username" minLength={3} maxLength={30}
              pattern="[A-Za-z0-9_]+" title="Letters, numbers and underscores only"
              value={username} onChange={(e) => setUsername(e.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" autoComplete="new-password" minLength={8}
              value={password} onChange={(e) => setPassword(e.target.value)} required />
            <small>At least 8 characters.</small>
          </div>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? "Creating account..." : "Create account"}
          </button>
        </form>
        {error && <p className="alert alert-error" role="alert">{error}</p>}
        <p className="authSwitch">Already a member? <Link to="/login">Log in</Link></p>
      </div>
    </div>
  );
}
