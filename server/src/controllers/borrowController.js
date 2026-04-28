import {
  createBorrowRecord,
  decrementBookCopies,
  findActiveBorrowForUser,
  findBookById,
  getActiveBorrowRecordForUser,
  incrementBookCopies,
  listBorrowRecordsForUser,
  returnBorrowRecord
} from "../config/db.js";
import { calculateDueDate } from "../utils/calculateDueDate.js";

export async function borrowBook(req, res) {
  const { bookId } = req.body;

  const existingRecord = await findActiveBorrowForUser(req.user._id, bookId);
  if (existingRecord) {
    return res.status(409).json({ message: "You already have this book checked out." });
  }

  const book = await findBookById(bookId);
  if (!book) {
    return res.status(404).json({ message: "Book not found." });
  }

  if (book.availableCopies <= 0) {
    return res.status(400).json({ message: "This book is currently unavailable." });
  }

  await decrementBookCopies(bookId);

  const borrowDate = new Date().toISOString();
  const record = await createBorrowRecord({
    userId: req.user._id,
    bookId,
    borrowDate,
    dueDate: calculateDueDate(new Date(borrowDate)).toISOString(),
    status: "borrowed"
  });

  res.status(201).json({ record });
}

export async function returnBook(req, res) {
  const record = await getActiveBorrowRecordForUser(req.params.recordId, req.user._id);

  if (!record) {
    return res.status(404).json({ message: "Active borrow record not found." });
  }

  await returnBorrowRecord(req.params.recordId);
  await incrementBookCopies(record.book._id);

  res.json({ message: "Book returned successfully." });
}

export async function myBorrowedBooks(req, res) {
  const records = await listBorrowRecordsForUser(req.user._id);
  res.json({ records });
}
