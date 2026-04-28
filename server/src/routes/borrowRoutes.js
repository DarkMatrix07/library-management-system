import { Router } from "express";
import { borrowBook, myBorrowedBooks, returnBook } from "../controllers/borrowController.js";
import { protect } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.use(protect);
router.get("/me", asyncHandler(myBorrowedBooks));
router.post("/", asyncHandler(borrowBook));
router.patch("/:recordId/return", asyncHandler(returnBook));

export default router;
