import { Outlet } from "react-router-dom";
import { Navbar } from "../components/Navbar";

export function AppShell() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main className="page" id="main-content">
        <Outlet />
      </main>
    </div>
  );
}
