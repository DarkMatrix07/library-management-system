import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/client";
import { useAuth } from "../hooks/useAuth";

export function RegisterPage() {
  const navigate = useNavigate();
  const { persistAuth } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  function updateField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const response = await api.post("/auth/register", form);
      persistAuth(response.data);
      navigate(response.data.user.role === "admin" ? "/admin" : "/dashboard");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Registration failed.");
    }
  }

  return (
    <section className="auth-layout">
      <section className="auth-card">
        <p className="section-kicker">Registration</p>
        <h1 className="auth-display">Create Account</h1>
        <p className="lead">Set up a student profile and begin using the library system immediately.</p>
        <form className="form" onSubmit={handleSubmit}>
          <input className="input" placeholder="Full name" value={form.name} onChange={(e) => updateField("name", e.target.value)} />
          <input className="input" placeholder="Email" value={form.email} onChange={(e) => updateField("email", e.target.value)} />
          <input
            className="input"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => updateField("password", e.target.value)}
          />
          <button className="button yellow" type="submit">
            Register
          </button>
        </form>
        {error && <p className="notice error">{error}</p>}
        <p className="muted">
          Already registered? <Link className="ghost-link" to="/login">Login</Link>
        </p>
      </section>
      <aside className="auth-sidecopy">
        <p className="quote-mark">"</p>
        <h2 className="section-display">Membership with a sharp geometric identity.</h2>
        <p className="lead">Every account connects search, borrowing history, and return status in a single ledger.</p>
      </aside>
    </section>
  );
}
