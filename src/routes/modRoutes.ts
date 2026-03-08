import express from "express";
import { 
  getMods, 
  getModById, 
  createMod, 
  updateMod, 
  deleteMod,
  getComments,
  addComment,
  deleteComment,
  rateMod,
  incrementDownloads
} from "../controllers/modController.js";
import { upload, uploadImage } from "../controllers/uploadController.js";
import { protect, adminOnly, optionalProtect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getMods);
router.get("/:id", getModById);
router.post("/", protect, adminOnly, createMod);
router.put("/:id", protect, adminOnly, updateMod);
router.delete("/:id", protect, adminOnly, deleteMod);

// Upload
router.post("/upload", protect, adminOnly, upload.single("image"), uploadImage);

// Comments
router.get("/:modId/comments", getComments);
router.post("/:modId/comments", protect, addComment);
router.delete("/comments/:commentId", protect, deleteComment);

// Rating
router.post("/:id/rate", protect, rateMod);

// Downloads
router.post("/:id/download", protect, incrementDownloads);

export default router;
