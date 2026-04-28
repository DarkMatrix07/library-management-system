import { useEffect, useState } from "react";
import api from "../api/client";
import { BorrowTable } from "../components/BorrowTable";

export function DashboardPage() {
  const [records, setRecords] = useState([]);

  async function loadRecords() {
    const response = await api.get("/borrow-records/me");
    setRecords(response.data.records);
  }

  useEffect(() => {
    loadRecords();
  }, []);

  async function handleReturn(recordId) {
    await api.patch(`/borrow-records/${recordId}/return`);
    loadRecords();
  }

  return (
    <section className="stack-lg">
      <section className="section-header">
        <p className="section-kicker">Student dashboard</p>
        <h1 className="admin-title">My Borrowed Books</h1>
        <p className="lead">Track active loans, due dates, and completed returns in one place.</p>
      </section>
      <BorrowTable records={records} onReturn={handleReturn} />
    </section>
  );
}
