import { Router } from "express";
import { getBookById, listBooks } from "../controllers/bookController.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.get("/", asyncHandler(listBooks));
router.get("/:bookId", asyncHandler(getBookById));

export default router;
