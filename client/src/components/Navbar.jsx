import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <Link className="brand" to="/">
        <span className="brand-badge" aria-hidden="true">
          <span className="brand-shape circle" />
          <span className="brand-shape square" />
          <span className="brand-shape triangle" />
        </span>
        <div className="brand-copy">
          <strong>Library Book Catalog</strong>
          <p>Geometric borrowing, catalog control, and member tracking</p>
        </div>
      </Link>

      <nav className="nav-links">
        <NavLink to="/">Catalog</NavLink>
        {user && <NavLink to="/dashboard">My Books</NavLink>}
        {user?.role === "admin" && <NavLink to="/admin">Librarian Panel</NavLink>}
      </nav>

      <div className="nav-actions">
        {user ? (
          <>
            <span className="user-chip">
              {user.name} <small>{user.role}</small>
            </span>
            <button className="button ghost no-arrow" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className="button outline no-arrow" to="/login">
              Login
            </Link>
            <Link className="button yellow no-arrow" to="/login">
              Librarian
            </Link>
            <Link className="button blue" to="/register">
              Register
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
