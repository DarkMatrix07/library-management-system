export function SearchFilters({ filters, categories, onChange }) {
  return (
    <section className="filters-shell">
      <div className="filters">
        <label className="filters-field">
          <span className="filters-label">Search</span>
          <input
            className="input"
            placeholder="Search by title, author, or ISBN"
            value={filters.q}
            onChange={(event) => onChange("q", event.target.value)}
          />
        </label>
        <label className="filters-field">
          <span className="filters-label">Category</span>
          <select className="input" value={filters.category} onChange={(event) => onChange("category", event.target.value)}>
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
        <label className="filters-field">
          <span className="filters-label">Availability</span>
          <select className="input" value={filters.status} onChange={(event) => onChange("status", event.target.value)}>
            <option value="">Any availability</option>
            <option value="available">Available</option>
            <option value="limited">Limited</option>
            <option value="unavailable">Unavailable</option>
          </select>
        </label>
      </div>
    </section>
  );
}
