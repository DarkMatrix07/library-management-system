import { Router } from "express";
import {
  adminBorrowRecords,
  adminDashboard,
  createBook,
  deleteBook,
  updateBook
} from "../controllers/adminController.js";
import { protect, requireRole } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.use(protect, requireRole("admin"));
router.get("/dashboard", asyncHandler(adminDashboard));
router.get("/borrow-records", asyncHandler(adminBorrowRecords));
router.post("/books", asyncHandler(createBook));
router.put("/books/:bookId", asyncHandler(updateBook));
router.delete("/books/:bookId", asyncHandler(deleteBook));

export default router;
