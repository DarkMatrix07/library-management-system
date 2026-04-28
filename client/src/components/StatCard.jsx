export function StatCard({ label, value }) {
  return (
    <div className="stat-card">
      <span className="metric-label">{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
