function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-tag">
          <span>●</span> LEARN TECHNOLOGY THE SMART WAY
        </div>

        <h1>
          Learn Tech.
          <br />
          Build Skills.
          <br />
          <span>Shape Your Future.</span>
        </h1>

        <p>
          Explore programming, web development and Artificial Intelligence with
          simple notes, practical examples and beginner-friendly learning
          resources.
        </p>

        <div className="hero-buttons">
          <a href="#courses" className="primary-btn">
            Explore Courses →
          </a>

          <a href="#about" className="secondary-btn">
            Know About Me
          </a>
        </div>

        <div className="hero-stats">
          <div>
            <h3>10+</h3>
            <span>Tech Topics</span>
          </div>

          <div>
            <h3>Easy</h3>
            <span>Learning Style</span>
          </div>

          <div>
            <h3>100%</h3>
            <span>Practical Focus</span>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="visual-glow"></div>

        <div className="code-card">
          <div className="code-header">
            <div className="dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <span>hello-world.js</span>
          </div>

          <div className="code-body">
            <p>
              <span className="code-purple">const</span> developer = {"{"}
            </p>
            <p className="indent">
              name: <span className="code-green">"Future Developer"</span>,
            </p>
            <p className="indent">
              skills: [<span className="code-orange">"React"</span>,
            </p>
            <p className="indent">
              <span className="code-orange">"Node.js"</span>,
              <span className="code-orange">"Python"</span>],
            </p>
            <p className="indent">
              learning: <span className="code-green">true</span>
            </p>
            <p>{"};"}</p>
            <br />
            <p>
              <span className="code-purple">console</span>.log(
            </p>
            <p className="indent">
              <span className="code-green">"Keep Learning!"</span>
            </p>
            <p>);</p>
          </div>
        </div>

        <div className="floating-card card-one">
          <span>⚛</span> React.js
        </div>

        <div className="floating-card card-two">
          <span>🐍</span> Python
        </div>

        <div className="floating-card card-three">
          <span>✦</span> AI / ML
        </div>
      </div>
    </section>
  );
}

export default Hero;
