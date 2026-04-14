
import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import { addSalary, getSalary, getAllSalaries } from "../controllers/salaryController.js";

const router = express.Router();

router.post("/add", verifyToken, addSalary);
router.get("/", verifyToken, getAllSalaries);
router.get("/:id", verifyToken, getSalary);

export default router;