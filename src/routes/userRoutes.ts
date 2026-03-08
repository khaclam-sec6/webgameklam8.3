import express from "express";
import { getProfile, changePassword } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/profile", protect, getProfile);
router.post("/change-password", protect, changePassword);

export default router;
