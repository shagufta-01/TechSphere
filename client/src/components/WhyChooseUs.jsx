const benefits = [
  {
    icon: "📚",
    title: "Easy-to-Understand Notes",
    description: "Complex technical concepts explained in simple language.",
  },
  {
    icon: "💻",
    title: "Practical Code Examples",
    description: "Learn by understanding real code and practical examples.",
  },
  {
    icon: "🚀",
    title: "Beginner Friendly",
    description: "Start from zero and gradually move towards advanced topics.",
  },
  {
    icon: "🎯",
    title: "Career Focused Learning",
    description: "Build knowledge that helps you in projects and interviews.",
  },
];

function WhyChooseUs() {
  return (
    <section className="why-section section">
      <div className="section-heading">
        <span className="section-tag">OUR LEARNING APPROACH</span>
        <h2>
          Why Learn <span>With Us?</span>
        </h2>
        <p>Learning technology doesn't have to be complicated.</p>
      </div>

      <div className="benefit-grid">
        {benefits.map((item, index) => (
          <div className="benefit-card" key={index}>
            <div className="benefit-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;
