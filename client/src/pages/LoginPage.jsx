import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/client";
import { useAuth } from "../hooks/useAuth";

export function LoginPage() {
  const navigate = useNavigate();
  const { persistAuth } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  function updateField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const response = await api.post("/auth/login", form);
      persistAuth(response.data);
      navigate(response.data.user.role === "admin" ? "/admin" : "/dashboard");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Login failed.");
    }
  }

  function useLibrarianCredentials() {
    setForm({
      email: "admin@library.local",
      password: "password123"
    });
    setError("");
  }

  function useStudentCredentials() {
    setForm({
      email: "student@library.local",
      password: "password123"
    });
    setError("");
  }

  return (
    <section className="auth-layout">
      <section className="auth-card">
        <p className="section-kicker">Authentication</p>
        <h1 className="auth-display">Login</h1>
        <p className="lead">Enter the catalog as a student or librarian.</p>
        <form className="form" onSubmit={handleSubmit}>
          <input className="input" placeholder="Email" value={form.email} onChange={(e) => updateField("email", e.target.value)} />
          <input
            className="input"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => updateField("password", e.target.value)}
          />
          <button className="button blue" type="submit">
            Sign in
          </button>
        </form>
        {error && <p className="notice error">{error}</p>}
        <p className="muted">
          Need an account? <Link className="ghost-link" to="/register">Create one</Link>
        </p>
      </section>
      <aside className="auth-sidecopy">
        <p className="section-kicker">Seeded access</p>
        <h2 className="section-display">Demo accounts are ready.</h2>
        <p className="lead">Use either seeded account below to enter the system as a librarian or student.</p>
        <div className="credential-card">
          <div className="credential-row">
            <span className="book-meta">Email</span>
            <strong>admin@library.local</strong>
          </div>
          <div className="credential-row">
            <span className="book-meta">Password</span>
            <strong>password123</strong>
          </div>
          <button className="button yellow no-arrow" type="button" onClick={useLibrarianCredentials}>
            Use Librarian Login
          </button>
        </div>
        <div className="credential-card">
          <div className="credential-row">
            <span className="book-meta">Email</span>
            <strong>student@library.local</strong>
          </div>
          <div className="credential-row">
            <span className="book-meta">Password</span>
            <strong>password123</strong>
          </div>
          <button className="button yellow no-arrow" type="button" onClick={useStudentCredentials}>
            Use Student Login
          </button>
        </div>
      </aside>
    </section>
  );
}
