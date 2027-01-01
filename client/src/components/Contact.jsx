import { useRef, useState } from "react";
import "./Contact.css";

const API_URL = "https://backendtechsphere-4zkq.onrender.com/api/enquiries";

function Contact() {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setStatus({ type: "", message: "" });

    const formData = new FormData(event.currentTarget);

    const enquiryData = {
      fullName: formData.get("Full Name")?.trim(),
      email: formData.get("Email")?.trim(),
      mobileNumber: formData.get("Mobile Number")?.trim(),
      interestedCourse: formData.get("Interested Course"),
      currentEducation: formData.get("Current Education"),
      message: formData.get("Message")?.trim(),
    };

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(enquiryData),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Your enquiry has been submitted successfully!");
        formRef.current?.reset();
      }

      setStatus({
        type: "success",
        message:
          data.message || "Your enquiry has been submitted successfully!",
      });

      event.currentTarget.reset();
    } catch (error) {
      console.error("Enquiry submission failed:", error);

      setStatus({
        type: "error",
        message: error.message || "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="contact-info">
          <span className="contact-tag">GET IN TOUCH</span>

          <h2>Let's Start Your Learning Journey!</h2>

          <p>
            Have questions about our courses? Want to learn programming, web
            development or Artificial Intelligence? Fill out the form and I'll
            get back to you.
          </p>

          <div className="contact-detail">
            <span>📧</span>
            <div>
              <h4>Email</h4>
              <p>shaguftafatima444@gmail.com</p>
            </div>
          </div>

          <div className="contact-detail">
            <span>💻</span>
            <div>
              <h4>Learn & Build</h4>
              <p>Start your journey in technology.</p>
            </div>
          </div>
        </div>

        <div className="contact-form-box">
          <h3>Send Your Enquiry</h3>
          <p>Fill in the details below. I'll contact you soon.</p>

          <form ref={formRef} onSubmit={handleSubmit}>
            <div className="contact-input-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="Full Name"
                placeholder="Enter your full name"
                maxLength="100"
                required
              />
            </div>

            <div className="contact-input-group">
              <label>Email Address *</label>
              <input
                type="email"
                name="Email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="contact-input-group">
              <label>Mobile Number *</label>
              <input
                type="tel"
                name="Mobile Number"
                placeholder="Enter your mobile number"
                pattern="[0-9]{10}"
                maxLength="10"
                minLength="10"
                required
              />
            </div>

            <div className="contact-input-group">
              <label>Interested Course *</label>
              <select name="Interested Course" required defaultValue="">
                <option value="" disabled>
                  Select a course
                </option>
                <option value="Web Development">Web Development</option>
                <option value="MERN Stack">MERN Stack</option>
                <option value="React">React JS</option>
                <option value="Node.js">Node.js</option>
                <option value="MongoDB">MongoDB</option>
                <option value="Python">Python Programming</option>
                <option value="Artificial Intelligence">
                  Artificial Intelligence
                </option>
                <option value="Machine Learning">Machine Learning</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="contact-input-group">
              <label>Current Education</label>
              <select name="Current Education" defaultValue="">
                <option value="">Select your education</option>
                <option value="School Student">School Student</option>
                <option value="12th Pass">12th Pass</option>
                <option value="Undergraduate">Undergraduate</option>
                <option value="Graduate">Graduate</option>
                <option value="Working Professional">
                  Working Professional
                </option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="contact-input-group">
              <label>Your Message</label>
              <textarea
                name="Message"
                rows="4"
                maxLength="2000"
                placeholder="Tell me what you want to learn..."
              />
            </div>

            {status.message && (
              <p
                role="status"
                style={{
                  color: status.type === "success" ? "green" : "red",
                  marginBottom: "15px",
                }}
              >
                {status.message}
              </p>
            )}

            <button
              type="submit"
              className="contact-submit-btn"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit Enquiry →"}
            </button>

            <small className="contact-privacy">
              Your information will only be used to respond to your enquiry.
            </small>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
