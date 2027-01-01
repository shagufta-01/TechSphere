const projects = [
  {
    number: "01",
    title: "HeyBuddy AI",
    type: "AI Application",
    description:
      "An AI-powered chat application built using modern web technologies.",
    tech: "React • Node.js • MongoDB",
  },
  {
    number: "02",
    title: "Blogify",
    type: "Full Stack Application",
    description:
      "A blogging platform with user authentication and content management.",
    tech: "React • Express • MongoDB",
  },
  {
    number: "03",
    title: "URL Shortener",
    type: "Web Application",
    description:
      "A web application that converts long URLs into shorter links.",
    tech: "Node.js • Express • MongoDB",
  },
  {
    number: "04",
    title: "Offline-Chatting-App",
    type: "Full Stack Application",
    description:
      "A chat application that works offline and syncs messages when online.",
    tech: "React • Node.js • MongoDB",
  },
  {
    number: "05",
    title: "Expense-Tracer Public",
    type: "Full Stack Application",
    description: "A web application to track and manage personal expenses.",
    tech: "React • Node.js • MongoDB",
  },
  {
    number: "06",
    title: "TechSphere Public",
    type: "Full Stack Application",
    description:
      "A portfolio website showcasing projects and providing contact functionality.",
    tech: "React • Node.js • MongoDB",
  },
];

function Projects() {
  return (
    <section className="projects-section section" id="projects">
      <div className="section-heading">
        <span className="section-tag">MY WORK</span>
        <h2>
          Projects I've <span>Built</span>
        </h2>
        <p>Some of my learning experiences and development projects.</p>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.number}>
            <div className="project-number">{project.number}</div>
            <span className="project-type">{project.type}</span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-tech">{project.tech}</div>
            <a
              href="https://github.com/shagufta-01"
              target="_blank"
              rel="noreferrer"
            >
              View GitHub ↗
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
