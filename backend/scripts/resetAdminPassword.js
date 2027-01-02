const dotenv = require("dotenv");
const mongoose = require("mongoose");

dotenv.config();

const connectDB = require("../config/db");
const Admin = require("../models/Admin");

const resetAdminPassword = async () => {
  try {
    await connectDB();

    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password) {
      throw new Error("ADMIN_EMAIL or ADMIN_PASSWORD is missing.");
    }

    if (password.length < 8) {
      throw new Error("Password must be at least 8 characters.");
    }

    const admin = await Admin.findOne({ email });

    if (!admin) {
      throw new Error("Admin account not found.");
    }

    // Model's pre-save hook will hash this password once.
    admin.password = password;

    await admin.save();

    console.log("Admin password reset successfully!");
  } catch (error) {
    console.error("Password reset failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

resetAdminPassword();
