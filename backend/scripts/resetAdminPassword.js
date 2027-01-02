const dotenv = require("dotenv");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

dotenv.config();

const connectDB = require("../config/db");
const Admin = require("../models/Admin");

const resetAdminPassword = async () => {
  try {
    await connectDB();

    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password) {
      throw new Error("ADMIN_EMAIL or ADMIN_PASSWORD missing.");
    }

    if (password.length < 8) {
      throw new Error("Password must be at least 8 characters.");
    }

    const admin = await Admin.findOne({ email });

    if (!admin) {
      throw new Error("Admin account not found.");
    }

    // Direct update: password ko bcrypt se hash karo
    const salt = await bcrypt.genSalt(12);
    admin.password = await bcrypt.hash(password, salt);

    await admin.save();

    console.log("Admin password reset successfully!");
  } catch (error) {
    console.error("Password reset failed:", error.message);
  } finally {
    await mongoose.disconnect();
    process.exit();
  }
};

resetAdminPassword();
