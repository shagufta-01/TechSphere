const express = require("express");

const router = express.Router();

const {
  signup,
  login,
  logout,
  getMe,
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");

// Signup API
router.post("/signup", signup);

// Login API
router.post("/login", login);

// Logout API
router.post("/logout", logout);

// Get logged-in user
router.get("/me", authMiddleware, getMe);

module.exports = router;
