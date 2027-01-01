const Enquiry = require("../models/Enquiry");

const createEnquiry = async (req, res) => {
  try {
    const {
      fullName,
      email,
      mobileNumber,
      interestedCourse,
      currentEducation,
      message,
    } = req.body;

    // Required field validation
    if (!fullName || !email || !mobileNumber || !interestedCourse) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    // Indian mobile number validation
    if (!/^[0-9]{10}$/.test(mobileNumber)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid 10-digit mobile number.",
      });
    }

    const enquiry = await Enquiry.create({
      fullName,
      email,
      mobileNumber,
      interestedCourse,
      currentEducation,
      message,
    });

    return res.status(201).json({
      success: true,
      message: "Your enquiry has been submitted successfully!",
      enquiryId: enquiry._id,
    });
  } catch (error) {
    console.error("Enquiry submission error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again later.",
    });
  }
};

module.exports = { createEnquiry };
