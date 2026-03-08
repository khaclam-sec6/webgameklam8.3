import express from "express";
import { 
  getDashboardStats, 
  getAllUsers, 
  updateUser, 
  deleteUser,
  getAllOrders,
  updateOrder,
  deleteOrder,
  getAllNews,
  createNews,
  updateNews,
  deleteNews
} from "../controllers/adminController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/stats", protect, adminOnly, getDashboardStats);

// User Management
router.get("/users", protect, adminOnly, getAllUsers);
router.put("/users/:id", protect, adminOnly, updateUser);
router.delete("/users/:id", protect, adminOnly, deleteUser);

// Order Management
router.get("/orders", protect, adminOnly, getAllOrders);
router.put("/orders/:id", protect, adminOnly, updateOrder);
router.delete("/orders/:id", protect, adminOnly, deleteOrder);

// News Management
router.get("/news", protect, adminOnly, getAllNews);
router.post("/news", protect, adminOnly, createNews);
router.put("/news/:id", protect, adminOnly, updateNews);
router.delete("/news/:id", protect, adminOnly, deleteNews);

export default router;
