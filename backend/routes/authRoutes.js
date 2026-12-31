const express = require("express");
const router = express.Router();

// Controllers
const {
  signup,
  login,
  logout,
  getMe,
} = require("../controllers/authController");

// Middleware
const authMiddleware = require("../middleware/authMiddleware");

// Create new account
router.post("/signup", signup);

// Login user
router.post("/login", login);

// Logout user
router.post("/logout", logout);

// Get currently logged-in user
router.get("/me", authMiddleware, getMe);

module.exports = router;
