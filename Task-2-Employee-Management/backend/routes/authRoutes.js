import express from "express";

import {
  register,
  login,
  getProfile,
  updateProfile,
} from "../controllers/authController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Register new user
router.post("/register", register);

// Login user
router.post("/login", login);

// Get logged-in user profile
router.get("/profile", protect, getProfile);

// Update logged-in user profile
router.put("/profile", protect, updateProfile);

export default router;