import mongoose from "mongoose";
import { Book } from "../models/Book.js";
import { BorrowRecord } from "../models/BorrowRecord.js";
import { User } from "../models/User.js";
import { seedBooks } from "../seed/books.js";

function syncAvailability(book) {
  const totalCopies = Number(book.totalCopies);
  const availableCopies = Number(book.availableCopies);

  if (availableCopies <= 0) {
    return "unavailable";
  }

  if (availableCopies < totalCopies) {
    return "limited";
  }

  return "available";
}

function toId(value) {
  if (!value) {
    return value;
  }

  return value.toString();
}

function toPlain(document) {
  if (!document) {
    return null;
  }

  return typeof document.toObject === "function" ? document.toObject() : document;
}

function isValidId(id) {
  return mongoose.isValidObjectId(id);
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function toUser(document) {
  const user = toPlain(document);
  if (!user) {
    return null;
  }

  return {
    _id: toId(user._id),
    name: user.name,
    email: user.email,
    password: user.password,
    role: user.role,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt
  };
}

function toBook(document) {
  const book = toPlain(document);
  if (!book) {
    return null;
  }

  return {
    _id: toId(book._id),
    title: book.title,
    author: book.author,
    category: book.category,
    isbn: book.isbn,
    description: book.description,
    coverImage: book.coverImage,
    totalCopies: book.totalCopies,
    availableCopies: book.availableCopies,
    availabilityStatus: book.availabilityStatus,
    publishedYear: book.publishedYear,
    createdAt: book.createdAt,
    updatedAt: book.updatedAt
  };
}

function toUserSummary(user) {
  const plainUser = toPlain(user);
  if (!plainUser || !plainUser.name) {
    return undefined;
  }

  return {
    _id: toId(plainUser._id),
    name: plainUser.name,
    email: plainUser.email
  };
}

function toBookSummary(book) {
  const plainBook = toPlain(book);
  if (!plainBook || !plainBook.title) {
    return undefined;
  }

  return {
    _id: toId(plainBook._id),
    title: plainBook.title,
    author: plainBook.author,
    category: plainBook.category,
    coverImage: plainBook.coverImage
  };
}

function toBorrowRecord(document, { includeUser = true } = {}) {
  const record = toPlain(document);
  if (!record) {
    return null;
  }

  const normalizedRecord = {
    _id: toId(record._id),
    book: toBookSummary(record.book) ?? toId(record.book),
    approvedBy: toId(record.approvedBy) || null,
    borrowDate: record.borrowDate,
    dueDate: record.dueDate,
    returnDate: record.returnDate,
    status: record.status,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt
  };

  if (includeUser) {
    normalizedRecord.user = toUserSummary(record.user) ?? toId(record.user);
  }

  return normalizedRecord;
}

function normalizeBookPayload(book) {
  const totalCopies = Number(book.totalCopies ?? 1);
  const availableCopies = Number(book.availableCopies ?? totalCopies);

  return {
    title: book.title?.trim(),
    author: book.author?.trim(),
    category: book.category?.trim(),
    isbn: book.isbn?.trim() || undefined,
    description: book.description || "",
    coverImage: book.coverImage || "",
    totalCopies,
    availableCopies,
    availabilityStatus: syncAvailability({ totalCopies, availableCopies }),
    publishedYear: book.publishedYear ? Number(book.publishedYear) : undefined
  };
}

async function seedDatabaseIfEmpty() {
  const [userCount, bookCount] = await Promise.all([User.countDocuments(), Book.countDocuments()]);

  if (userCount || bookCount) {
    return;
  }

  const [admin, student] = await User.create([
    {
      name: "Admin User",
      email: "admin@library.local",
      password: "password123",
      role: "admin"
    },
    {
      name: "Student Demo",
      email: "student@library.local",
      password: "password123",
      role: "student"
    }
  ]);

  const seededBooks = await Book.insertMany(
    seedBooks.map((book, index) => {
      const availableCopies = index === 0 ? Number(book.availableCopies) - 1 : Number(book.availableCopies);
      return normalizeBookPayload({
        ...book,
        availableCopies
      });
    })
  );

  const borrowDate = new Date();
  const dueDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  await BorrowRecord.create({
    user: student._id,
    book: seededBooks[0]._id,
    approvedBy: admin._id,
    borrowDate,
    dueDate,
    status: "borrowed"
  });
}

export async function connectDatabase() {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    throw new Error("MONGODB_URI is required. Set it in server/.env.");
  }

  await mongoose.connect(mongoUri, {
    dbName: process.env.MONGODB_DB_NAME || "library_catalog",
    serverSelectionTimeoutMS: 10000
  });

  await seedDatabaseIfEmpty();
  console.log(`Connected to MongoDB database "${mongoose.connection.name}"`);
  return mongoose.connection;
}

export function normalizeUser(user) {
  const normalizedUser = toUser(user);
  if (!normalizedUser) {
    return null;
  }

  return {
    _id: normalizedUser._id,
    name: normalizedUser.name,
    email: normalizedUser.email,
    role: normalizedUser.role,
    createdAt: normalizedUser.createdAt,
    updatedAt: normalizedUser.updatedAt
  };
}

export async function findUserByEmail(email) {
  return toUser(await User.findOne({ email: email.trim().toLowerCase() }));
}

export async function findUserById(id) {
  if (!isValidId(id)) {
    return null;
  }

  return toUser(await User.findById(id));
}

export async function createUser({ name, email, password, role }) {
  const user = await User.create({
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password,
    role
  });

  return toUser(user);
}

export async function updateOverdueStatuses() {
  await BorrowRecord.updateMany(
    {
      status: { $ne: "returned" },
      dueDate: { $lt: new Date() }
    },
    {
      $set: { status: "overdue" }
    }
  );
}

export async function listBooks({ q, category, status }) {
  const filter = {};

  if (q) {
    const term = new RegExp(escapeRegex(String(q)), "i");
    filter.$or = [{ title: term }, { author: term }, { isbn: term }];
  }

  if (category) {
    filter.category = category;
  }

  if (status) {
    filter.availabilityStatus = status;
  }

  const books = await Book.find(filter).sort({ createdAt: -1 });
  return books.map(toBook);
}

export async function listCategories() {
  const categories = await Book.distinct("category");
  return categories.sort((a, b) => a.localeCompare(b));
}

export async function findBookById(id) {
  if (!isValidId(id)) {
    return null;
  }

  return toBook(await Book.findById(id));
}

export async function createBook(book) {
  return toBook(await Book.create(normalizeBookPayload(book)));
}

export async function updateBook(id, updates) {
  if (!isValidId(id)) {
    return null;
  }

  const book = await Book.findById(id);
  if (!book) {
    return null;
  }

  const fields = ["title", "author", "category", "description", "coverImage"];
  fields.forEach((field) => {
    if (updates[field] !== undefined) {
      book[field] = typeof updates[field] === "string" ? updates[field].trim() : updates[field];
    }
  });

  if (updates.isbn !== undefined) {
    book.isbn = updates.isbn?.trim() || undefined;
  }

  if (updates.totalCopies !== undefined) {
    book.totalCopies = Number(updates.totalCopies);
  }

  if (updates.availableCopies !== undefined) {
    book.availableCopies = Number(updates.availableCopies);
  }

  if (updates.publishedYear !== undefined) {
    book.publishedYear = updates.publishedYear ? Number(updates.publishedYear) : undefined;
  }

  book.availabilityStatus = syncAvailability(book);
  await book.save();
  return toBook(book);
}

export async function deleteBook(id) {
  if (!isValidId(id)) {
    return false;
  }

  const result = await Book.deleteOne({ _id: id });
  if (result.deletedCount > 0) {
    await BorrowRecord.deleteMany({ book: id });
  }

  return result.deletedCount > 0;
}

export async function decrementBookCopies(id) {
  if (!isValidId(id)) {
    return null;
  }

  const book = await Book.findById(id);
  if (!book) {
    return null;
  }

  book.availableCopies = Number(book.availableCopies) - 1;
  book.availabilityStatus = syncAvailability(book);
  await book.save();
  return toBook(book);
}

export async function incrementBookCopies(id) {
  if (!isValidId(id)) {
    return null;
  }

  const book = await Book.findById(id);
  if (!book) {
    return null;
  }

  book.availableCopies = Number(book.availableCopies) + 1;
  book.availabilityStatus = syncAvailability(book);
  await book.save();
  return toBook(book);
}

export async function findActiveBorrowForUser(userId, bookId) {
  if (!isValidId(userId) || !isValidId(bookId)) {
    return null;
  }

  return toBorrowRecord(
    await BorrowRecord.findOne({
      user: userId,
      book: bookId,
      status: { $in: ["borrowed", "overdue"] }
    })
  );
}

export async function createBorrowRecord({ userId, bookId, approvedBy, borrowDate, dueDate, status }) {
  const record = await BorrowRecord.create({
    user: userId,
    book: bookId,
    approvedBy: approvedBy || undefined,
    borrowDate,
    dueDate,
    status
  });

  return getBorrowRecordById(record._id);
}

export async function getBorrowRecordById(id) {
  if (!isValidId(id)) {
    return null;
  }

  const record = await BorrowRecord.findById(id)
    .populate("user", "name email")
    .populate("book", "title author category coverImage");

  return toBorrowRecord(record);
}

export async function getActiveBorrowRecordForUser(recordId, userId) {
  if (!isValidId(recordId) || !isValidId(userId)) {
    return null;
  }

  const record = await BorrowRecord.findOne({
    _id: recordId,
    user: userId,
    status: { $in: ["borrowed", "overdue"] }
  })
    .populate("user", "name email")
    .populate("book", "title author category coverImage");

  return toBorrowRecord(record);
}

export async function returnBorrowRecord(recordId) {
  if (!isValidId(recordId)) {
    return null;
  }

  await BorrowRecord.updateOne(
    { _id: recordId },
    {
      $set: {
        status: "returned",
        returnDate: new Date()
      }
    }
  );

  return getBorrowRecordById(recordId);
}

export async function listBorrowRecordsForUser(userId) {
  await updateOverdueStatuses();

  if (!isValidId(userId)) {
    return [];
  }

  const records = await BorrowRecord.find({ user: userId })
    .populate("book", "title author category coverImage")
    .sort({ createdAt: -1 });

  return records.map((record) => toBorrowRecord(record, { includeUser: false }));
}

export async function listAllBorrowRecords() {
  await updateOverdueStatuses();

  const records = await BorrowRecord.find()
    .populate("user", "name email")
    .populate("book", "title author category coverImage")
    .sort({ createdAt: -1 });

  return records.map(toBorrowRecord);
}

export async function countBooks() {
  return Book.countDocuments();
}

export async function countStudents() {
  return User.countDocuments({ role: "student" });
}

export async function countBorrowRecords() {
  return BorrowRecord.countDocuments();
}

export async function countBorrowRecordsByStatus(status) {
  return BorrowRecord.countDocuments({ status });
}

export async function booksByCategory() {
  return Book.aggregate([
    {
      $group: {
        _id: "$category",
        count: { $sum: 1 }
      }
    },
    {
      $sort: {
        count: -1,
        _id: 1
      }
    }
  ]);
}

export async function hasActiveBorrowForBook(bookId) {
  if (!isValidId(bookId)) {
    return false;
  }

  return Boolean(
    await BorrowRecord.exists({
      book: bookId,
      status: { $in: ["borrowed", "overdue"] }
    })
  );
}

export async function resetDatabase() {
  await BorrowRecord.deleteMany({});
  await Book.deleteMany({});
  await User.deleteMany({});
  await seedDatabaseIfEmpty();
}
