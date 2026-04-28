import { useEffect, useState } from "react";
import api from "../../api/client";
import { StatCard } from "../../components/StatCard";

export function AdminOverviewPage() {
  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    async function loadDashboard() {
      const response = await api.get("/admin/dashboard");
      setDashboard(response.data);
    }

    loadDashboard();
  }, []);

  if (!dashboard) {
    return <div className="state-card">Loading admin dashboard...</div>;
  }

  return (
    <section className="stack-lg">
      <section className="section-header">
        <p className="section-kicker">Librarian control</p>
        <h1 className="admin-title">Librarian Panel</h1>
        <p className="lead">Monitor inventory, student usage, circulation volume, and overdue activity.</p>
      </section>

      <section className="stats-band">
        <div className="stats-grid">
          <StatCard label="Total books" value={dashboard.stats.totalBooks} />
          <StatCard label="Students" value={dashboard.stats.totalStudents} />
          <StatCard label="Borrow records" value={dashboard.stats.totalBorrowRecords} />
          <StatCard label="Active borrows" value={dashboard.stats.activeBorrows} />
          <StatCard label="Overdue" value={dashboard.stats.overdueRecords} />
        </div>
      </section>

      <section className="panel">
        <p className="section-kicker">Collection breakdown</p>
        <h2 className="section-display">Books by category</h2>
        <div className="category-list">
          {dashboard.booksByCategory.map((item) => (
            <div className="category-row" key={item._id}>
              <span className="book-meta">{item._id}</span>
              <strong>{item.count}</strong>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
}
