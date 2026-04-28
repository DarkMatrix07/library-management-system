import { Link } from "react-router-dom";

export function BookCard({ book }) {
  return (
    <article className="book-card">
      <div className="book-card__meta">
        <span className={`status-pill ${book.availabilityStatus}`}>{book.availabilityStatus}</span>
        <span className="book-meta">{book.category}</span>
      </div>
      <h3>{book.title}</h3>
      <p className="book-meta">by {book.author}</p>
      <p>{book.description || "Catalog copy pending description update."}</p>
      <div className="book-card__footer">
        <span className="book-meta">
          {book.availableCopies}/{book.totalCopies} copies available
        </span>
        <Link className="button ghost small no-arrow" to={`/books/${book._id}`}>
          View details
        </Link>
      </div>
    </article>
  );
}
