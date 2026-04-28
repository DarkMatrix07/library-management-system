import { findBookById, listBooks as getBooks, listCategories } from "../config/db.js";

export async function listBooks(req, res) {
  const { q, category, status } = req.query;
  const [books, categories] = await Promise.all([getBooks({ q, category, status }), listCategories()]);

  res.json({ books, categories });
}

export async function getBookById(req, res) {
  const book = await findBookById(req.params.bookId);

  if (!book) {
    return res.status(404).json({ message: "Book not found." });
  }

  res.json({ book });
}
