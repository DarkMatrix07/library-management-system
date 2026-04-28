import { useEffect, useState } from "react";
import api from "../../api/client";
import { BorrowTable } from "../../components/BorrowTable";

export function AdminBorrowRecordsPage() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    async function loadRecords() {
      const response = await api.get("/admin/borrow-records");
      setRecords(response.data.records);
    }

    loadRecords();
  }, []);

  return (
    <section className="stack-lg">
      <section className="section-header">
        <p className="section-kicker">Activity ledger</p>
        <h1 className="admin-title">Borrow Records</h1>
        <p className="lead">Review active loans, returns, and overdue status across all students.</p>
      </section>
      <BorrowTable records={records} showUser />
    </section>
  );
}
