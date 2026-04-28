import {
  booksByCategory,
  countBooks,
  countBorrowRecords,
  countBorrowRecordsByStatus,
  countStudents,
  createBook as insertBook,
  deleteBook as removeBook,
  findBookById,
  hasActiveBorrowForBook,
  listAllBorrowRecords,
  updateBook as persistBook,
  updateOverdueStatuses
} from "../config/db.js";

export async function createBook(req, res) {
  if (Number(req.body.availableCopies) > Number(req.body.totalCopies)) {
    return res.status(400).json({ message: "Available copies cannot exceed total copies." });
  }

  const book = await insertBook(req.body);
  res.status(201).json({ book });
}

export async function updateBook(req, res) {
  const book = await findBookById(req.params.bookId);

  if (!book) {
    return res.status(404).json({ message: "Book not found." });
  }

  const nextTotal = req.body.totalCopies !== undefined ? Number(req.body.totalCopies) : Number(book.totalCopies);
  const nextAvailable =
    req.body.availableCopies !== undefined ? Number(req.body.availableCopies) : Number(book.availableCopies);

  if (nextAvailable > nextTotal) {
    return res.status(400).json({ message: "Available copies cannot exceed total copies." });
  }

  const updated = await persistBook(req.params.bookId, req.body);
  res.json({ book: updated });
}

export async function deleteBook(req, res) {
  if (await hasActiveBorrowForBook(req.params.bookId)) {
    return res.status(400).json({ message: "Cannot delete a book that is currently borrowed." });
  }

  const deleted = await removeBook(req.params.bookId);
  if (!deleted) {
    return res.status(404).json({ message: "Book not found." });
  }

  res.json({ message: "Book deleted successfully." });
}

export async function adminBorrowRecords(req, res) {
  const records = await listAllBorrowRecords();
  res.json({ records });
}

export async function adminDashboard(req, res) {
  await updateOverdueStatuses();
  const [totalBooks, totalStudents, totalBorrowRecords, activeBorrows, overdueRecords, categoryCounts] =
    await Promise.all([
      countBooks(),
      countStudents(),
      countBorrowRecords(),
      countBorrowRecordsByStatus("borrowed"),
      countBorrowRecordsByStatus("overdue"),
      booksByCategory()
    ]);

  res.json({
    stats: {
      totalBooks,
      totalStudents,
      totalBorrowRecords,
      activeBorrows,
      overdueRecords
    },
    booksByCategory: categoryCounts
  });
}
