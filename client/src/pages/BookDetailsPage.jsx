import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/client";
import { useAuth } from "../hooks/useAuth";

export function BookDetailsPage() {
  const { bookId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadBook() {
      const response = await api.get(`/books/${bookId}`);
      setBook(response.data.book);
    }

    loadBook();
  }, [bookId]);

  async function handleBorrow() {
    if (!user) {
      navigate("/login");
      return;
    }

    try {
      await api.post("/borrow-records", { bookId });
      setMessage("Book borrowed successfully. Check your dashboard for the due date.");
      const response = await api.get(`/books/${bookId}`);
      setBook(response.data.book);
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to borrow this book right now.");
    }
  }

  if (!book) {
    return <div className="state-card">Loading book details...</div>;
  }

  return (
    <section className="detail-layout">
      <div className="detail-card">
        <p className="section-kicker">Book dossier</p>
        <span className={`status-pill ${book.availabilityStatus}`}>{book.availabilityStatus}</span>
        <h1 className="detail-title">{book.title}</h1>
        <p className="muted">
          {book.author} · {book.category} · {book.publishedYear || "Year unavailable"}
        </p>
        <p className="dropcap-paragraph">{book.description || "No summary has been entered for this title yet."}</p>
        <div className="detail-facts">
          <div>
            <span>ISBN</span>
            <strong>{book.isbn || "Not provided"}</strong>
          </div>
          <div>
            <span>Copies available</span>
            <strong>
              {book.availableCopies}/{book.totalCopies}
            </strong>
          </div>
        </div>
        <button className="button yellow" disabled={book.availableCopies <= 0} onClick={handleBorrow}>
          Borrow book
        </button>
        {message && <p className="notice">{message}</p>}
      </div>
      <aside className="detail-sidebar">
        <section className="inverted-panel panel">
          <p className="section-kicker">Borrowing note</p>
          <h2 className="section-display">Availability updates in real time.</h2>
          <p>
            Borrowing reduces available copies immediately and the return flow restores them, keeping the catalog and
            dashboard synchronized.
          </p>
        </section>
        <section className="panel" style={{ background: "var(--yellow)" }}>
          <p className="section-kicker">Collection metadata</p>
          <div className="meta-block">
            <span>Category</span>
            <strong>{book.category}</strong>
          </div>
          <div className="meta-block">
            <span>Published</span>
            <strong>{book.publishedYear || "Unknown"}</strong>
          </div>
        </section>
      </aside>
    </section>
  );
}
