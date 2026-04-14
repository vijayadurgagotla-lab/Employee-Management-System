import express from "express";
import { changePassword } from "../controllers/settingcontroller.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.put("/change-password", verifyToken, changePassword);

export default router;