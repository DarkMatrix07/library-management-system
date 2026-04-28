import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <section className="not-found-layout">
      <div className="state-card">
        <p className="section-kicker">404</p>
        <h1 className="not-found-title">Page not found</h1>
        <p className="lead">The page you requested does not exist in this catalog.</p>
        <Link className="button" to="/">
          Return home
        </Link>
      </div>
      <aside className="not-found-aside">
        <h2 className="section-display">Strong structure only works when the route exists.</h2>
      </aside>
    </section>
  );
}
