import React, { useMemo, useState } from "react";
import "./WebDevelopment.css";
import modules from "./webDevelopmentData";


function WebDevelopment() {
const [activeModule, setActiveModule] = useState(0);
const [search, setSearch] = useState("");

const currentModule = modules[activeModule];

const filteredModules = useMemo(() => {
const query = search.trim().toLowerCase();

if (!query) return modules;

return modules.filter((module) => {
const searchableContent = [
module.title,
module.description,
...module.topics
].join(" ").toLowerCase();

return searchableContent.includes(query);
});
}, [search]);

const goToModule = (index) => {
if (index >= 0 && index < modules.length) {
setActiveModule(index);
}
};

return (

  <div className="learning-page">


{/* HERO SECTION */}

<section className="learning-hero">
  <span className="hero-label">
    COMPLETE WEB DEVELOPMENT COURSE
  </span>


<h1>Learn Web Development From Zero to Full Stack</h1>

<p>
  Learn how websites work, build beautiful user interfaces,
  write JavaScript, create backend APIs, manage databases
  and deploy real-world web applications.
</p>


<div className="hero-stats">
  <div>
    <strong>09</strong>
    <span>Learning Modules</span>
  </div>


<div>
  <strong>40+</strong>
  <span>Core Topics</span>
</div>


<div>
<strong>100%</strong>
<span>Practical Learning</span>
</div>

  </div>
</section>


{/* MAIN COURSE LAYOUT */}

<div className="course-layout">


{/* SIDEBAR */}

<aside className="course-sidebar">
  <h3>Course Content</h3>


<input
type="text"
className="course-search"
placeholder="Search modules..."
value={search}
onChange={(e) => setSearch(e.target.value)}
/>

<div>
  {filteredModules.length > 0 ? (
    filteredModules.map((module) => {
      const originalIndex = modules.findIndex(
        (item) => item.id === module.id
      );


return (
<button
key={module.id}
className={`module-button ${activeModule === originalIndex ? "active" : ""}`}
onClick={() => goToModule(originalIndex)}
>

<span className="module-number">
{String(module.id).padStart(2, "0")}
</span>

<span>{module.title}</span>
</button>
);
})
) : (
<p className="no-results">
No modules found.
</p>
)}

  </div>
</aside>


{/* LESSON CONTENT */}

<main className="notes-content">


<span className="topic-label">
  MODULE {String(currentModule.id).padStart(2, "0")}
</span>


<h2>{currentModule.title}</h2>

<p className="module-description">
  {currentModule.description}
</p>


<span className="level-tag">
  {currentModule.level}
</span>


{/* TOPIC OVERVIEW */}

<section className="note-section">
  <h3>What You Will Learn</h3>


  <div className="topic-list">
    {currentModule.topics.map((topic, index) => (
      <div className="topic-item" key={topic}>
        <span>{String(index + 1).padStart(2, "0")}</span>
        <strong>{topic}</strong>
      </div>
    ))}
  </div>
</section>


{/* DETAILED LESSON SECTIONS */}
{currentModule.sections.map((section) => (

  <section className="note-section" key={section.title}>


<h3>{section.title}</h3>

{section.paragraphs?.map((paragraph, paragraphIndex) => (

  <p key={paragraphIndex}>{paragraph}</p>
))}


{/* CONCEPT CARDS */}
{section.concepts && (

  <div className="concept-grid">
    {section.concepts.map((concept) => (
      <div className="concept-card" key={concept.title}>
        <h4>{concept.title}</h4>
        <p>{concept.description}</p>
        <span>{concept.extra}</span>
      </div>
    ))}
  </div>
)}


{/* COMPARISON TABLE */}
{section.comparison && (

  <div className="comparison-table">
    {section.comparison.map((row, rowIndex) => (
      <div
        className={`comparison-row ${rowIndex === 0 ? "comparison-heading" : ""}`}
        key={rowIndex}
      >
        {row.map((cell, cellIndex) => (
          <span key={cellIndex}>{cell}</span>
        ))}
      </div>
    ))}
  </div>
)}


{/* DIAGRAM */}
{section.diagram && (
<div className="flow-diagram">
{section.diagram.map((item, diagramIndex) => (
<React.Fragment key={item[0]}>
<div className={`flow-box ${item[2] || ""}`}>
<strong>{item[0]}</strong>
<span>{item[1]}</span>
</div>

{diagramIndex !== section.diagram.length - 1 && (
<div className="flow-arrow">↓</div>
)}
</React.Fragment>
))}
</div>
)}

{/* CODE EXAMPLE */}
{section.code && (
<div className="code-example">
<span>CODE EXAMPLE</span>
<pre>
<code>{section.code}</code>
</pre>
</div>
)}

{/* REAL WORLD EXAMPLE */}
{section.example && (
<div className="example-box">
<strong>Real-World Example</strong>
<p>{section.example}</p>
</div>
)}

</section>
))}

{/* PRACTICAL ASSIGNMENTS */}
{currentModule.practice && (
<section className="practice-section">
<h3>Practical Assignments</h3>

<p>
Practise these tasks yourself to strengthen
your understanding of this module.
</p>

<ol>
{currentModule.practice.map((task, index) => (
<li key={index}>{task}</li>
))}
</ol>
</section>
)}

{/* INTERVIEW QUESTIONS */}
{currentModule.interview && (
<section className="interview-section">
<h3>Interview Questions & Answers</h3>

{currentModule.interview.map((item, index) => (
<details key={index}>
<summary>{item[0]}</summary>
<p>{item[1]}</p>
</details>
))}
</section>
)}

{/* PREVIOUS / NEXT NAVIGATION */}
<div className="lesson-navigation">
<button
onClick={() => goToModule(activeModule - 1)}
disabled={activeModule === 0}
>
← Previous Module
</button>

<button
onClick={() => goToModule(activeModule + 1)}
disabled={activeModule === modules.length - 1}
>
Next Module →
</button>
</div>

</main>
</div>
</div>
);
}

export default WebDevelopment;