function About() {
  return (
    <section className="about-section section" id="about">
      <div className="about-visual">
        <div className="about-box">
          <span className="about-symbol">{"</>"}</span>
          <h3>Developer</h3>
          <p>Teacher • Creator • Tech Enthusiast</p>
          <div className="about-line"></div>
          <p className="about-quote">
            "Learning never stops. Every line of code is a new opportunity to
            grow."
          </p>
        </div>
      </div>

      <div className="about-content">
        <span className="section-tag">GET TO KNOW ME</span>
        <h2>
          Hi, I'm a <span>Tech Enthusiast.</span>
        </h2>

        <p>
          I'm a Computer Science graduate passionate about technology,
          programming, Artificial Intelligence and teaching.
        </p>

        <p>
          My goal is to make technical education easier for beginners by sharing
          simple explanations, practical examples and useful learning resources.
        </p>

        <a href="#projects" className="primary-btn">
          Discover My Work →
        </a>
      </div>
    </section>
  );
}

export default About;
