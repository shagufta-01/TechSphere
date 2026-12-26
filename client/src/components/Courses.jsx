import { Link } from "react-router-dom";

const courses = [
  {
    icon: "🌐",
    title: "Web Development",
    description: "Learn the building blocks of modern websites.",
    topics: "HTML • CSS • JavaScript",
    color: "blue",
    path: "/courses/web-development",
  },
  {
    icon: "⚛️",
    title: "React.js",
    description: "Build interactive and dynamic user interfaces.",
    topics: "Components • Hooks • Routing",
    color: "orange",
    path: "/courses/react",
  },
  {
    icon: "🟢",
    title: "Node.js & Express",
    description: "Understand backend development and APIs.",
    topics: "Node • Express • REST APIs",
    color: "green",
    path: "/courses/nodejs",
  },
  {
    icon: "🍃",
    title: "MongoDB",
    description: "Learn database concepts and data management.",
    topics: "CRUD • Schema • Aggregation",
    color: "green",
    path: "/courses/mongodb",
  },
  {
    icon: "🐍",
    title: "Python Programming",
    description: "Start programming with beginner-friendly lessons.",
    topics: "Basics • OOP • Projects",
    color: "blue",
    path: "/courses/python",
  },
  {
    icon: "🤖",
    title: "AI & Machine Learning",
    description: "Explore intelligent systems and machine learning.",
    topics: "Learn AI, Machine Learning, Deep Learning and Generative AI.",
    color: "orange",
    path: "/courses/ai",
  },
];

function Courses() {
  return (
    <section className="courses section" id="courses">
      <div className="section-heading">
        <span className="section-tag">EXPLORE AND LEARN</span>
        <h2>
          Explore Our <span>Courses</span>
        </h2>
        <p>
          Everything you need to start your technology journey, explained in a
          simple and practical way.
        </p>
      </div>

      <div className="course-grid">
        {courses.map((course) => (
          <div className="course-card" key={course.title}>
            <div className={`course-icon ${course.color}`}>{course.icon}</div>

            <h3>{course.title}</h3>
            <p>{course.description}</p>

            <div className="course-topics">{course.topics}</div>

            <Link to={course.path} className="course-link">
              Explore Notes <span>→</span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Courses;
