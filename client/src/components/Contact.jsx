import "./Contact.css";

function Contact() {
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
              <p>your-email@example.com</p>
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

          <form
            action="https://formsubmit.co/YOUR_EMAIL@example.com"
            method="POST"
          >
            <input type="hidden" name="_subject" value="New Course Enquiry!" />
            <input type="hidden" name="_template" value="table" />

            <div className="contact-input-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="Full Name"
                placeholder="Enter your full name"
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
                placeholder="Tell me what you want to learn..."
              />
            </div>

            <button type="submit" className="contact-submit-btn">
              Submit Enquiry →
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
