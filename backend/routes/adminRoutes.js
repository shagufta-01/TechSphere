const express = require("express");
const router = express.Router();

const {
  loginAdmin,
  logoutAdmin,
  getAdminMe,
  getAllEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
} = require("../controllers/adminController");

const adminMiddleware = require("../middleware/adminMiddleware");

// Public admin login
router.post("/login", loginAdmin);

// Admin protected routes
router.post("/logout", adminMiddleware, logoutAdmin);
router.get("/me", adminMiddleware, getAdminMe);

router.get("/enquiries", adminMiddleware, getAllEnquiries);

router.patch("/enquiries/:id", adminMiddleware, updateEnquiryStatus);

router.delete("/enquiries/:id", adminMiddleware, deleteEnquiry);

module.exports = router;
