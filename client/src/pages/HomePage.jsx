import { useEffect, useState } from "react";
import api from "../api/client";
import { BookCard } from "../components/BookCard";
import { SearchFilters } from "../components/SearchFilters";

export function HomePage() {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({ q: "", category: "", status: "" });
  const [loading, setLoading] = useState(true);

  const featuredCategories = categories
    .map((category) => ({
      name: category,
      count: books.filter((book) => book.category === category).length
    }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
    .slice(0, 3);

  useEffect(() => {
    async function loadBooks() {
      setLoading(true);
      const response = await api.get("/books", { params: filters });
      setBooks(response.data.books);
      setCategories(response.data.categories);
      setLoading(false);
    }

    loadBooks();
  }, [filters]);

  function updateFilter(name, value) {
    setFilters((current) => ({ ...current, [name]: value }));
  }

  return (
    <section className="stack-lg">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Digital library system</span>
          <h1>Read in Color.</h1>
          <p className="hero-lead">
            A Bauhaus-inspired library platform with bold catalog search, precise due-date tracking, and a proper
            administrative control surface for books, members, and borrowing activity.
          </p>
          <div className="hero-actions">
            <span className="catalog-count">{books.length} titles in the visible catalog</span>
            <span className="status-pill available">Live catalog</span>
          </div>
          <div className="hero-metrics">
            <div className="metric-block">
              <span className="metric-value">Search</span>
              <span className="metric-label">Title, author, category, ISBN</span>
            </div>
            <div className="metric-block">
              <span className="metric-value">Borrow</span>
              <span className="metric-label">Issue and return workflow</span>
            </div>
            <div className="metric-block">
              <span className="metric-value">Admin</span>
              <span className="metric-label">Inventory and activity control</span>
            </div>
          </div>
        </div>
        <aside className="hero-aside">
          <p className="section-kicker">Built from the catalog brief</p>
          <div className="hero-composition" aria-hidden="true">
            <span className="shape circle" />
            <span className="shape square" />
            <span className="shape square blue" />
            <span className="shape triangle" />
          </div>
          <ul className="editorial-list">
            <li>Catalog search by title, author, category, and ISBN</li>
            <li>User dashboard for borrowed books and due dates</li>
            <li>Admin CRUD for books plus borrow monitoring</li>
          </ul>
        </aside>
      </section>

      <section className="section-header">
        <p className="section-kicker">Catalog</p>
        <h2 className="section-display">A searchable index built like a poster.</h2>
        <p className="lead">
          The interface is organized as a geometric composition: thick borders, primary color blocks, sharp shadows,
          and direct interactions that feel mechanical instead of decorative.
        </p>
      </section>

      <section className="catalog-stage">
        <div className="catalog-stage__intro">
          <p className="section-kicker">Catalog workspace</p>
          <h3 className="catalog-stage__title">Find the right shelf faster.</h3>
          <p className="lead">
            Use the filters as a librarian-grade lookup tool: narrow by title, author, category, or availability and
            move directly into the book detail view.
          </p>
          <div className="catalog-stage__chips">
            {featuredCategories.map((category, index) => (
              <div className={`catalog-chip tone-${(index % 3) + 1}`} key={category.name}>
                <span className="book-meta">{category.name}</span>
                <strong>{category.count} visible</strong>
              </div>
            ))}
          </div>
        </div>
        <aside className="catalog-stage__poster">
          <div className="catalog-stage__stat">
            <span className="book-meta">Visible books</span>
            <strong>{books.length}</strong>
          </div>
          <div className="catalog-stage__stat">
            <span className="book-meta">Categories</span>
            <strong>{categories.length}</strong>
          </div>
          <div className="catalog-stage__rail">
            <span className="catalog-stage__bar red" />
            <span className="catalog-stage__bar yellow" />
            <span className="catalog-stage__bar blue" />
          </div>
        </aside>
      </section>

      <SearchFilters filters={filters} categories={categories} onChange={updateFilter} />

      {loading ? (
        <div className="state-card">Loading catalog...</div>
      ) : (
        <section className="catalog-results-shell">
          <section className="catalog-summary">
            <div>
              <p className="section-kicker">Visible results</p>
              <h3 className="catalog-results__title">Browse the current matching catalog.</h3>
            </div>
            <span className="catalog-count">{books.length} matching books</span>
          </section>

          {books.length ? (
            <section className="book-grid">
              {books.map((book) => (
                <BookCard key={book._id} book={book} />
              ))}
            </section>
          ) : (
            <div className="state-card">
              <p className="section-kicker">No results</p>
              <h3 className="catalog-results__title">Nothing matches the current filter set.</h3>
              <p className="lead">Try a broader search term or clear the category and availability filters.</p>
            </div>
          )}
        </section>
      )}

    </section>
  );
}
