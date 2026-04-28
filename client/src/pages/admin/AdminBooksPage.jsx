import { useEffect, useState } from "react";
import api from "../../api/client";

const initialForm = {
  title: "",
  author: "",
  category: "",
  isbn: "",
  description: "",
  totalCopies: 1,
  availableCopies: 1,
  publishedYear: ""
};

export function AdminBooksPage() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState("");
  const [error, setError] = useState("");

  async function loadBooks() {
    const response = await api.get("/books");
    setBooks(response.data.books);
  }

  useEffect(() => {
    loadBooks();
  }, []);

  function updateField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const payload = {
      ...form,
      totalCopies: Number(form.totalCopies),
      availableCopies: Number(form.availableCopies),
      publishedYear: form.publishedYear ? Number(form.publishedYear) : undefined
    };

    try {
      if (editingId) {
        await api.put(`/admin/books/${editingId}`, payload);
      } else {
        await api.post("/admin/books", payload);
      }

      setForm(initialForm);
      setEditingId("");
      loadBooks();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to save this book.");
    }
  }

  function startEdit(book) {
    setEditingId(book._id);
    setForm({
      title: book.title,
      author: book.author,
      category: book.category,
      isbn: book.isbn || "",
      description: book.description || "",
      totalCopies: book.totalCopies,
      availableCopies: book.availableCopies,
      publishedYear: book.publishedYear || ""
    });
  }

  async function handleDelete(bookId) {
    await api.delete(`/admin/books/${bookId}`);
    loadBooks();
  }

  return (
    <section className="admin-grid">
      <section className="panel">
        <p className="section-kicker">Librarian tools</p>
        <h1 className="admin-title">{editingId ? "Edit Book" : "Add Book"}</h1>
        <form className="form" onSubmit={handleSubmit}>
          <input className="input" placeholder="Title" value={form.title} onChange={(e) => updateField("title", e.target.value)} />
          <input className="input" placeholder="Author" value={form.author} onChange={(e) => updateField("author", e.target.value)} />
          <input className="input" placeholder="Category" value={form.category} onChange={(e) => updateField("category", e.target.value)} />
          <input className="input" placeholder="ISBN" value={form.isbn} onChange={(e) => updateField("isbn", e.target.value)} />
          <input
            className="input"
            placeholder="Published year"
            value={form.publishedYear}
            onChange={(e) => updateField("publishedYear", e.target.value)}
          />
          <div className="split-inputs">
            <input
              className="input"
              type="number"
              min="1"
              placeholder="Total copies"
              value={form.totalCopies}
              onChange={(e) => updateField("totalCopies", e.target.value)}
            />
            <input
              className="input"
              type="number"
              min="0"
              placeholder="Available copies"
              value={form.availableCopies}
              onChange={(e) => updateField("availableCopies", e.target.value)}
            />
          </div>
          <textarea
            className="input textarea"
            placeholder="Description"
            value={form.description}
            onChange={(e) => updateField("description", e.target.value)}
          />
          <button className="button" type="submit">
            {editingId ? "Update book" : "Create book"}
          </button>
        </form>
        {error && <p className="notice error">{error}</p>}
      </section>

      <section className="panel">
        <p className="section-kicker">Inventory list</p>
        <h2 className="section-display">Catalog Inventory</h2>
        <div className="admin-book-list">
          {books.map((book) => (
            <div className="admin-book-row" key={book._id}>
              <div>
                <strong>{book.title}</strong>
                <p className="muted">
                  {book.author} - {book.category}
                </p>
              </div>
              <div className="row-actions">
                <button className="button ghost small no-arrow" onClick={() => startEdit(book)}>
                  Edit
                </button>
                <button className="button danger small no-arrow" onClick={() => handleDelete(book._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
}
