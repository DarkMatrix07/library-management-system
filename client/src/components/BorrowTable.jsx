export function BorrowTable({ records, showUser = false, onReturn }) {
  if (!records.length) {
    return (
      <div className="state-card">
        <p className="section-kicker">Records</p>
        <h2 className="section-display">No active entries</h2>
        <p className="muted">Borrow activity will appear here as students issue and return books.</p>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Book</th>
            {showUser && <th>Student</th>}
            <th>Status</th>
            <th>Borrowed</th>
            <th>Due</th>
            <th>Returned</th>
            {onReturn && <th>Action</th>}
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <tr key={record._id}>
              <td>
                <strong>{record.book?.title}</strong>
                <div className="muted">{record.book?.author}</div>
              </td>
              {showUser && (
                <td>
                  <strong>{record.user?.name}</strong>
                  <div className="muted">{record.user?.email}</div>
                </td>
              )}
              <td>
                <span className={`status-pill ${record.status}`}>{record.status}</span>
              </td>
              <td>{new Date(record.borrowDate).toLocaleDateString()}</td>
              <td>{new Date(record.dueDate).toLocaleDateString()}</td>
              <td>{record.returnDate ? new Date(record.returnDate).toLocaleDateString() : "Not returned"}</td>
              {onReturn && (
                <td>
                  {record.status !== "returned" ? (
                    <button className="button small" onClick={() => onReturn(record._id)}>
                      Return
                    </button>
                  ) : (
                    <span className="muted">Complete</span>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
