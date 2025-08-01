import express from "express";
import {
  createUser,
  getAllUsers,
  deleteUser
} from "../controllers/userController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// 🔒 Only Admin Routes

// 📥 Create user
router.post(
  "/create",
  authMiddleware,
  roleMiddleware("admin"),
  createUser
);

// 📤 Get all users
router.get(
  "/all",
  authMiddleware,
  roleMiddleware("admin"),
  getAllUsers
);

// ❌ Delete user by ID
router.delete(
  "/delete/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deleteUser
);

export default router;
