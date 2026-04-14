
import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import {
  addEmployee,
  getEmployees,
  getEmployee,
  getEmployeeByUserId,       // ✅ added
  getEmployeesByDepartment,
  updateEmployee,
  deleteEmployee,
  upload
} from "../controllers/employeeController.js";

const router = express.Router();

router.get("/", verifyToken, getEmployees);
router.post("/add", verifyToken, upload.single("image"), addEmployee);
router.get("/department/:id", verifyToken, getEmployeesByDepartment);  // BEFORE /:id
router.get("/profile/:userId", verifyToken, getEmployeeByUserId);      // ✅ added - BEFORE /:id
router.get("/:id", verifyToken, getEmployee);
router.put("/:id", verifyToken, updateEmployee);
router.delete("/:id", verifyToken, deleteEmployee);

export default router;