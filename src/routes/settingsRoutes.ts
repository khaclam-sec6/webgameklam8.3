import express from "express";
import { getSettings, updateSetting } from "../controllers/settingsController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getSettings);
router.put("/", protect, adminOnly, updateSetting);

export default router;
